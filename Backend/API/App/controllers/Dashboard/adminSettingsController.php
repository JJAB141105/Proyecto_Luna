<?php
namespace App\Controllers;

use PDO;

class AdminSettingsController {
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
        $method = $_SERVER['REQUEST_METHOD'];
        $input = $this->getInput();
        $action = $_GET['action'] ?? $input['action'] ?? '';
        $userId = (int) ($_GET['user_id'] ?? $input['user_id'] ?? 0);

        if ($userId <= 0) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'ID de administrador requerido']);
            exit();
        }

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
            default:
                http_response_code(404);
                echo json_encode(['status' => 'error', 'message' => 'Acción no válida']);
                break;
        }
    }

    private function getSettings(int $userId): void {
        $stmt = $this->pdo->prepare(
            "SELECT a.id, b.name, b.lastname, b.email, b.phone, b.address, b.ci
             FROM admin a
             JOIN buyer b ON a.id_buyer = b.id
             WHERE a.id = ?"
        );
        $stmt->execute([$userId]);
        $profile = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$profile) {
            http_response_code(404);
            echo json_encode(['status' => 'error', 'message' => 'Administrador no encontrado']);
            exit();
        }

        echo json_encode([
            'status' => 'success',
            'data' => [
                'id'       => (int) $profile['id'],
                'name'     => $profile['name'],
                'lastname' => $profile['lastname'],
                'email'    => $profile['email'],
                'phone'    => $profile['phone'],
                'address'  => $profile['address'] ?? '',
                'ci'       => $profile['ci'] ?? '',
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
             WHERE id = (SELECT id_buyer FROM admin WHERE id = ?)"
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
            "SELECT b.password FROM buyer b JOIN admin a ON b.id = a.id_buyer WHERE a.id = ?"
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
            "UPDATE buyer SET password = ? WHERE id = (SELECT id_buyer FROM admin WHERE id = ?)"
        );
        $updateStmt->execute([$newHash, $userId]);

        echo json_encode(['status' => 'success', 'message' => 'Contraseña actualizada correctamente']);
        exit();
    }
}
