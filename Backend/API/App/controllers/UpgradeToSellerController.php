<?php
namespace App\Controllers;

use App\Helpers\Auth;
use PDO;

class UpgradeToSellerController {
    private PDO $pdo;

    public function __construct(PDO $pdo) {
        $this->pdo = $pdo;
    }

    public function upgrade(): void {
        $session = Auth::requireAuth();

        if ($session['user_type'] !== 'buyer') {
            http_response_code(403);
            echo json_encode(['status' => 'error', 'message' => 'Solo los compradores pueden convertirse en vendedores']);
            exit();
        }

        $buyerId = (int) $session['user_id'];
        $data = json_decode(file_get_contents('php://input'), true);

        $tradeName     = trim($data['tradeName'] ?? '');
        $tradePhone    = trim($data['tradePhone'] ?? '');
        $tradeAddress  = trim($data['tradeAddress'] ?? '');
        $tradeSchedule = trim($data['tradeSchedule'] ?? '');
        $tradeImageUrl = trim($data['tradeImageUrl'] ?? '');

        if ($tradeName === '') {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'El nombre del comercio es obligatorio']);
            exit();
        }

        // verify buyer exists
        $stmt = $this->pdo->prepare("SELECT id FROM buyer WHERE id = ?");
        $stmt->execute([$buyerId]);
        if (!$stmt->fetch()) {
            http_response_code(404);
            echo json_encode(['status' => 'error', 'message' => 'Comprador no encontrado']);
            exit();
        }

        // check if already a businessman
        $stmt = $this->pdo->prepare("SELECT id FROM businessman WHERE id_buyer = ?");
        $stmt->execute([$buyerId]);
        if ($stmt->fetch()) {
            http_response_code(409);
            echo json_encode(['status' => 'error', 'message' => 'Ya tienes un comercio registrado']);
            exit();
        }

        try {
            $this->pdo->beginTransaction();

            // create the trade
            $stmt = $this->pdo->prepare(
                "INSERT INTO trade (name, phone, address, schedule, image_url) VALUES (?, ?, ?, ?, ?)"
            );
            $stmt->execute([$tradeName, $tradePhone, $tradeAddress, $tradeSchedule, $tradeImageUrl]);
            $tradeId = (int) $this->pdo->lastInsertId();

            // create businessman linked to buyer and trade
            $stmt = $this->pdo->prepare(
                "INSERT INTO businessman (id_buyer, id_trade) VALUES (?, ?)"
            );
            $stmt->execute([$buyerId, $tradeId]);
            $businessmanId = (int) $this->pdo->lastInsertId();

            // revoke old buyer tokens (both access and refresh)
            Auth::revokeAllUserRefreshTokens($buyerId);
            $oldToken = Auth::getTokenFromRequest();
            if ($oldToken) Auth::revokeToken($oldToken);

            // generate new tokens for businessman identity
            $accessToken = Auth::generateAccessToken($businessmanId, 'businessman');
            $refreshToken = Auth::generateRefreshToken($businessmanId, 'businessman', 30 * 24 * 3600);

            $this->pdo->commit();

            echo json_encode([
                'status' => 'success',
                'message' => 'Comercio creado exitosamente. Tu nueva sesión ha sido iniciada.',
                'data' => [
                    'access_token' => $accessToken,
                    'refresh_token' => $refreshToken,
                    'refresh_expires_in' => 30 * 24 * 3600,
                    'user_type' => 'businessman',
                    'user_id' => $businessmanId,
                ],
            ]);
        } catch (\Exception $e) {
            $this->pdo->rollBack();
            http_response_code(500);
            echo json_encode(['status' => 'error', 'message' => 'Error al crear el comercio: ' . $e->getMessage()]);
        }
    }
}
