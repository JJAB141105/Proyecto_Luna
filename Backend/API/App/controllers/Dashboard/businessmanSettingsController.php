<?php
namespace App\Controllers;

use App\Helpers\Auth;
use PDO;

class BusinessmanSettingsController {
    private PDO $pdo;
    private ?array $inputData = null;

    public function __construct(PDO $pdo) {
        $this->pdo = $pdo;
    }

    private function getInput(): array {
        if ($this->inputData === null) {
            $this->inputData = json_decode(file_get_contents('php://input'), true) ?: [];
        }
        return $this->inputData;
    }

    public function handle(): void {
        $session = Auth::requireAuth();
        $userId  = (int) $session['user_id'];

        $method = $_SERVER['REQUEST_METHOD'];
        $input = $this->getInput();
        $action = $_GET['action'] ?? $input['action'] ?? '';

        switch (true) {
            case $method === 'GET' && $action === 'get_settings':
                $this->getSettings($userId);
                break;
            case $method === 'POST' && $action === 'update_profile':
                $this->updateProfile($userId);
                break;
            case $method === 'POST' && $action === 'change_password':
                $this->changePassword($userId);
                break;
            case $method === 'POST' && $action === 'update_trade':
                $this->updateTrade($userId);
                break;
            case $method === 'POST' && $action === 'update_trade_location':
                $this->updateTradeLocation($userId);
                break;
            case $method === 'POST' && $action === 'clear_trade_location':
                $this->clearTradeLocation($userId);
                break;
            default:
                http_response_code(404);
                echo json_encode(['status' => 'error', 'message' => 'Acción no válida']);
                break;
        }
    }

    private function getSettings(int $userId): void {
        $stmt = $this->pdo->prepare(
            "SELECT bm.id, b.name, b.lastname, b.email, b.phone, b.address, b.ci,
                    t.id AS trade_id, t.name AS trade_name, t.address AS trade_address,
                    t.id_fiscal, t.phone AS trade_phone, t.description AS trade_description,
                    t.latitude AS trade_latitude, t.longitude AS trade_longitude,
                    t.created_at AS trade_created_at
             FROM businessman bm
             JOIN buyer b ON bm.id_buyer = b.id
             LEFT JOIN trade t ON bm.id_trade = t.id
             WHERE bm.id = ?"
        );
        $stmt->execute([$userId]);
        $profile = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$profile) {
            http_response_code(404);
            echo json_encode(['status' => 'error', 'message' => 'Comerciante no encontrado']);
            exit();
        }

        echo json_encode([
            'status' => 'success',
            'data' => [
                'id'                => (int) $profile['id'],
                'name'              => $profile['name'],
                'lastname'          => $profile['lastname'],
                'email'             => $profile['email'],
                'phone'             => $profile['phone'],
                'address'           => $profile['address'] ?? '',
                'ci'                => $profile['ci'] ?? '',
                'trade_id'          => $profile['trade_id'] ? (int) $profile['trade_id'] : null,
                'trade_name'        => $profile['trade_name'] ?? '',
                'trade_address'     => $profile['trade_address'] ?? '',
                'id_fiscal'         => $profile['id_fiscal'] ?? '',
                'trade_phone'       => $profile['trade_phone'] ?? '',
                'trade_description' => $profile['trade_description'] ?? '',
                'trade_latitude'    => $profile['trade_latitude'] !== null ? (float) $profile['trade_latitude'] : null,
                'trade_longitude'   => $profile['trade_longitude'] !== null ? (float) $profile['trade_longitude'] : null,
                'trade_created_at'  => $profile['trade_created_at'] ?? '',
            ],
        ]);
        exit();
    }

    private function updateProfile(int $userId): void {
        $input = $this->getInput();
        if (!$input) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'Datos inválidos']);
            exit();
        }

        $stmt = $this->pdo->prepare(
            "UPDATE buyer SET name = ?, lastname = ?, email = ?, phone = ?, address = ?
             WHERE id = (SELECT id_buyer FROM businessman WHERE id = ?)"
        );
        $stmt->execute([
            trim($input['name'] ?? ''),
            trim($input['lastname'] ?? ''),
            trim($input['email'] ?? ''),
            trim($input['phone'] ?? ''),
            trim($input['address'] ?? ''),
            $userId,
        ]);

        echo json_encode(['status' => 'success', 'message' => 'Perfil actualizado correctamente']);
        exit();
    }

    private function changePassword(int $userId): void {
        $input = $this->getInput();
        if (!$input || empty($input['current_password']) || empty($input['new_password'])) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'Contraseña actual y nueva son requeridas']);
            exit();
        }

        $stmt = $this->pdo->prepare(
            "SELECT b.password FROM buyer b JOIN businessman bm ON b.id = bm.id_buyer WHERE bm.id = ?"
        );
        $stmt->execute([$userId]);
        $row = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$row || !password_verify($input['current_password'], $row['password'])) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'La contraseña actual no es correcta']);
            exit();
        }

        $newHash = password_hash($input['new_password'], PASSWORD_DEFAULT);
        $updateStmt = $this->pdo->prepare(
            "UPDATE buyer SET password = ? WHERE id = (SELECT id_buyer FROM businessman WHERE id = ?)"
        );
        $updateStmt->execute([$newHash, $userId]);

        echo json_encode(['status' => 'success', 'message' => 'Contraseña actualizada correctamente']);
        exit();
    }

    private function updateTrade(int $userId): void {
        $input = $this->getInput();
        if (!$input) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'Datos inválidos']);
            exit();
        }

        $stmt = $this->pdo->prepare("SELECT id_trade FROM businessman WHERE id = ?");
        $stmt->execute([$userId]);
        $bm = $stmt->fetch(PDO::FETCH_ASSOC);

        $tradeId = $bm['id_trade'] ?? null;

        if ($tradeId) {
            $stmt = $this->pdo->prepare(
                "UPDATE trade SET name = ?, address = ?, id_fiscal = ?, phone = ?, description = ? WHERE id = ?"
            );
            $stmt->execute([
                trim($input['trade_name'] ?? ''),
                trim($input['trade_address'] ?? ''),
                trim($input['id_fiscal'] ?? ''),
                trim($input['trade_phone'] ?? ''),
                trim($input['trade_description'] ?? ''),
                $tradeId,
            ]);
        } else {
            $stmt = $this->pdo->prepare(
                "INSERT INTO trade (name, address, id_fiscal, phone, description) VALUES (?, ?, ?, ?, ?)"
            );
            $stmt->execute([
                trim($input['trade_name'] ?? ''),
                trim($input['trade_address'] ?? ''),
                trim($input['id_fiscal'] ?? ''),
                trim($input['trade_phone'] ?? ''),
                trim($input['trade_description'] ?? ''),
            ]);
            $tradeId = (int) $this->pdo->lastInsertId();

            $updateStmt = $this->pdo->prepare("UPDATE businessman SET id_trade = ? WHERE id = ?");
            $updateStmt->execute([$tradeId, $userId]);
        }

        echo json_encode(['status' => 'success', 'message' => 'Información del comercio actualizada correctamente']);
        exit();
    }

    private function updateTradeLocation(int $userId): void {
        $input = $this->getInput();
        if (!$input) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'Datos inválidos']);
            exit();
        }

        $stmt = $this->pdo->prepare("SELECT id_trade FROM businessman WHERE id = ?");
        $stmt->execute([$userId]);
        $bm = $stmt->fetch(PDO::FETCH_ASSOC);
        $tradeId = $bm['id_trade'] ?? null;

        if (!$tradeId) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'El comercio no existe. Crea primero la información del comercio.']);
            exit();
        }

        $latitude = $input['latitude'] !== null && $input['latitude'] !== '' ? (float) $input['latitude'] : null;
        $longitude = $input['longitude'] !== null && $input['longitude'] !== '' ? (float) $input['longitude'] : null;

        if ($latitude === null || $longitude === null) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'Latitud y longitud son requeridas']);
            exit();
        }

        $stmt = $this->pdo->prepare("UPDATE trade SET latitude = ?, longitude = ? WHERE id = ?");
        $stmt->execute([$latitude, $longitude, $tradeId]);

        echo json_encode(['status' => 'success', 'message' => 'Ubicación guardada correctamente']);
        exit();
    }

    private function clearTradeLocation(int $userId): void {
        $stmt = $this->pdo->prepare("SELECT id_trade FROM businessman WHERE id = ?");
        $stmt->execute([$userId]);
        $bm = $stmt->fetch(PDO::FETCH_ASSOC);
        $tradeId = $bm['id_trade'] ?? null;

        if (!$tradeId) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'El comercio no existe.']);
            exit();
        }

        $stmt = $this->pdo->prepare("UPDATE trade SET latitude = NULL, longitude = NULL WHERE id = ?");
        $stmt->execute([$tradeId]);

        echo json_encode(['status' => 'success', 'message' => 'Ubicación eliminada correctamente']);
        exit();
    }
}
