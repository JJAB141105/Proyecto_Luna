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
            // revoca el refresh token inválido o expirado
            Auth::revokeRefreshToken($refreshToken);
            http_response_code(401);
            echo json_encode(['status' => 'error', 'message' => 'Refresh token inválido o expirado']);
            exit();
        }

        $userId = (int) $session['user_id'];
        $userType = $session['user_type'];
        $tokenId = (int) $session['id'];

        // leer el TTL restante ANTES de revocar
        $origStmt = $this->pdo->prepare(
            "SELECT TIMESTAMPDIFF(SECOND, NOW(), expires_at) AS ttl_remaining FROM refresh_tokens WHERE id = ?"
        );
        $origStmt->execute([$tokenId]);
        $origRow = $origStmt->fetch(PDO::FETCH_ASSOC);
        $ttl = $origRow ? max(3600, (int) $origRow['ttl_remaining']) : 24 * 3600;

        // revoca el refresh token actual para evitar reutilización
        Auth::revokeRefreshToken($refreshToken);

        // genera nuevo token de acceso
        $newAccessToken = Auth::generateAccessToken($userId, $userType);

        // genera nuevo refresh token preservando el TTL original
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
