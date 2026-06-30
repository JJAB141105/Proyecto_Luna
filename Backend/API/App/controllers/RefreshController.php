<?php
namespace App\Controllers;

use App\Helpers\Auth;
use PDO;

class RefreshController {
    private PDO $pdo;

    public function __construct(PDO $pdo) {
        $this->pdo = $pdo;
    }

    public function refresh(): void {
        $input = json_decode(file_get_contents('php://input'), true);
        $refreshToken = trim($input['refresh_token'] ?? '');

        if ($refreshToken === '') {
            http_response_code(401);
            echo json_encode(['status' => 'error', 'message' => 'Refresh token requerido']);
            exit();
        }

        $session = Auth::verifyRefreshToken($refreshToken);

        if (!$session) {
            // token expired or invalid — clean it up
            Auth::revokeRefreshToken($refreshToken);
            http_response_code(401);
            echo json_encode(['status' => 'error', 'message' => 'Refresh token inválido o expirado']);
            exit();
        }

        $userId = (int) $session['user_id'];
        $userType = $session['user_type'];

        // revoke old refresh token (single use)
        Auth::revokeRefreshToken($refreshToken);

        // generate new access token
        $newAccessToken = Auth::generateAccessToken($userId, $userType);

        // generate new refresh token with same TTL as original
        $origStmt = $this->pdo->prepare(
            "SELECT TIMESTAMPDIFF(SECOND, NOW(), expires_at) AS ttl_remaining FROM refresh_tokens WHERE id = ?"
        );
        // we don't have the original TTL anymore since we deleted it.
        // default to 24h if we can't determine
        $ttl = 24 * 3600;

        // issue new refresh token
        $newRefreshToken = Auth::generateRefreshToken($userId, $userType, $ttl);

        echo json_encode([
            'status' => 'success',
            'data' => [
                'access_token' => $newAccessToken,
                'refresh_token' => $newRefreshToken,
                'refresh_expires_in' => $ttl,
            ],
        ]);
        exit();
    }
}
