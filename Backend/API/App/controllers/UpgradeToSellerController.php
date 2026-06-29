<?php
namespace App\Controllers;

use App\Helpers\Auth;
use PDO;

class UpgradeToSellerController {
    private PDO $pdo;

    public function __construct(PDO $pdo) {
        $this->pdo = $pdo;
    }

    public function handle(): void {
        $session = Auth::requireAuth();
        if ($session['user_type'] !== 'buyer') {
            http_response_code(403);
            echo json_encode(['status' => 'error', 'message' => 'Solo los compradores pueden convertirse en vendedores']);
            exit();
        }

        $buyerId = (int) $session['user_id'];
        $input = json_decode(file_get_contents('php://input'), true);

        $name = trim($input['name'] ?? '');
        $idFiscal = trim($input['id_fiscal'] ?? '');
        $address = trim($input['address'] ?? '');
        $phone = trim($input['phone'] ?? '');
        $description = trim($input['description'] ?? '');

        if (empty($name)) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'El nombre del comercio es obligatorio']);
            exit();
        }

        $checkBuyer = $this->pdo->prepare("SELECT id FROM buyer WHERE id = ?");
        $checkBuyer->execute([$buyerId]);
        if (!$checkBuyer->fetch()) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'Comprador no encontrado']);
            exit();
        }

        $checkExisting = $this->pdo->prepare("SELECT id FROM businessman WHERE id_buyer = ?");
        $checkExisting->execute([$buyerId]);
        if ($checkExisting->fetch()) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'Ya tienes un comercio registrado']);
            exit();
        }

        try {
            $this->pdo->beginTransaction();

            $stmt = $this->pdo->prepare("INSERT INTO trade (name, address, id_fiscal) VALUES (?, ?, ?)");
            $stmt->execute([$name, $address, $idFiscal]);
            $tradeId = (int) $this->pdo->lastInsertId();

            $stmt = $this->pdo->prepare("INSERT INTO businessman (id_buyer, id_trade) VALUES (?, ?)");
            $stmt->execute([$buyerId, $tradeId]);
            $businessmanId = (int) $this->pdo->lastInsertId();

            Auth::revokeToken(Auth::getTokenFromRequest());
            $newToken = Auth::generateToken($businessmanId, 'businessman');

            $this->pdo->commit();

            echo json_encode([
                'status' => 'success',
                'message' => 'Felicidades, ahora eres un vendedor',
                'token' => $newToken,
                'user_type' => 'businessman',
                'user_id' => $businessmanId,
            ]);
        } catch (\Exception $e) {
            $this->pdo->rollBack();
            http_response_code(500);
            echo json_encode(['status' => 'error', 'message' => 'Error al crear el comercio: ' . $e->getMessage()]);
        }
    }
}
