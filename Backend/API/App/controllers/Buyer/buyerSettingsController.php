<?php
namespace App\Controllers;

use PDO;

class BuyerSettingsController {
    private PDO $pdo;

    public function __construct(PDO $pdo) {
        $this->pdo = $pdo;
    }

    public function handle(): void {
        $method = $_SERVER['REQUEST_METHOD'];
        $action = $_GET['action'] ?? '';

        switch (true) {
            case $method === 'GET' && $action === 'get_settings':
                $this->requireUserId();
                $this->getSettings((int) ($_GET['user_id'] ?? 0));
                break;
            case $method === 'POST' && $action === 'update_profile':
                $this->requireUserId();
                $this->updateProfile((int) ($_GET['user_id'] ?? 0));
                break;
            case $method === 'POST' && $action === 'change_password':
                $this->requireUserId();
                $this->changePassword((int) ($_GET['user_id'] ?? 0));
                break;
            case $method === 'POST' && $action === 'add_vehicle':
                $this->requireUserId();
                $this->addVehicle((int) ($_GET['user_id'] ?? 0));
                break;
            case $method === 'POST' && $action === 'delete_vehicle':
                $this->deleteVehicle();
                break;
            case $method === 'GET' && $action === 'get_brands':
                $this->getBrands();
                break;
            case $method === 'GET' && $action === 'get_models':
                $this->getModels();
                break;
            default:
                http_response_code(404);
                echo json_encode(['status' => 'error', 'message' => 'Acción no válida']);
                break;
        }
    }

    private function requireUserId(): void {
        $userId = (int) ($_GET['user_id'] ?? 0);
        if ($userId <= 0) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'ID de comprador requerido']);
            exit();
        }
    }

    private function getSettings(int $userId): void {
        $profileStmt = $this->pdo->prepare(
            "SELECT id, name, lastname, email, phone, address, ci FROM buyer WHERE id = ?"
        );
        $profileStmt->execute([$userId]);
        $profile = $profileStmt->fetch(PDO::FETCH_ASSOC);

        if (!$profile) {
            http_response_code(404);
            echo json_encode(['status' => 'error', 'message' => 'Comprador no encontrado']);
            exit();
        }

        $vehiclesStmt = $this->pdo->prepare(
            "SELECT v.id, v.plate, v.year, v.id_model, m.name AS model, br.name AS brand, br.id AS id_brand
             FROM vehicle v
             JOIN model m ON v.id_model = m.id
             JOIN brand br ON m.id_brand = br.id
             WHERE v.id_buyer = ?
             ORDER BY v.year DESC"
        );
        $vehiclesStmt->execute([$userId]);
        $vehicles = $vehiclesStmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode([
            'status' => 'success',
            'data'   => [
                'profile'  => $profile,
                'vehicles' => $vehicles,
            ],
        ]);
        exit();
    }

    private function updateProfile(int $userId): void {
        $input = json_decode(file_get_contents('php://input'), true);
        if (!$input) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'Datos inválidos']);
            exit();
        }

        $allowed = ['name', 'lastname', 'email', 'phone', 'address'];
        $fields = [];
        foreach ($allowed as $f) {
            if (isset($input[$f])) {
                $fields[$f] = trim($input[$f]);
            }
        }

        if (empty($fields)) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'No hay campos para actualizar']);
            exit();
        }

        $sets = [];
        $params = [];
        foreach ($fields as $col => $val) {
            $sets[] = "$col = ?";
            $params[] = $val;
        }
        $params[] = $userId;

        $stmt = $this->pdo->prepare(
            "UPDATE buyer SET " . implode(', ', $sets) . " WHERE id = ?"
        );
        $stmt->execute($params);

        if ($stmt->rowCount() > 0 || $stmt->errorCode() === '00000') {
            echo json_encode(['status' => 'success', 'message' => 'Perfil actualizado correctamente']);
        } else {
            http_response_code(500);
            echo json_encode(['status' => 'error', 'message' => 'Error al actualizar perfil']);
        }
        exit();
    }

    private function changePassword(int $userId): void {
        $input = json_decode(file_get_contents('php://input'), true);
        if (!$input || empty($input['current_password']) || empty($input['new_password'])) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'Contraseña actual y nueva son requeridas']);
            exit();
        }

        $stmt = $this->pdo->prepare("SELECT password FROM buyer WHERE id = ?");
        $stmt->execute([$userId]);
        $row = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$row || !password_verify($input['current_password'], $row['password'])) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'La contraseña actual no es correcta']);
            exit();
        }

        $newHash = password_hash($input['new_password'], PASSWORD_DEFAULT);
        $updateStmt = $this->pdo->prepare("UPDATE buyer SET password = ? WHERE id = ?");
        $updateStmt->execute([$newHash, $userId]);

        echo json_encode(['status' => 'success', 'message' => 'Contraseña actualizada correctamente']);
        exit();
    }

    private function addVehicle(int $userId): void {
        $input = json_decode(file_get_contents('php://input'), true);
        if (!$input || empty($input['plate']) || empty($input['year']) || empty($input['id_model'])) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'Placa, año y modelo son requeridos']);
            exit();
        }

        $stmt = $this->pdo->prepare(
            "INSERT INTO vehicle (plate, year, id_model, id_buyer) VALUES (?, ?, ?, ?)"
        );
        $stmt->execute([strtoupper(trim($input['plate'])), (int) $input['year'], (int) $input['id_model'], $userId]);

        $newId = $this->pdo->lastInsertId();

        echo json_encode([
            'status'  => 'success',
            'message' => 'Vehículo agregado correctamente',
            'data'    => ['id' => (int) $newId],
        ]);
        exit();
    }

    private function deleteVehicle(): void {
        $input = json_decode(file_get_contents('php://input'), true);
        $vehicleId = $input['id'] ?? $_POST['id'] ?? 0;

        if (!$vehicleId) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'ID de vehículo requerido']);
            exit();
        }

        $stmt = $this->pdo->prepare("DELETE FROM vehicle WHERE id = ?");
        $stmt->execute([(int) $vehicleId]);

        echo json_encode(['status' => 'success', 'message' => 'Vehículo eliminado correctamente']);
        exit();
    }

    private function getBrands(): void {
        $stmt = $this->pdo->query("SELECT id, name FROM brand ORDER BY name");
        $brands = $stmt->fetchAll(PDO::FETCH_ASSOC);
        echo json_encode(['status' => 'success', 'data' => $brands]);
        exit();
    }

    private function getModels(): void {
        $idBrand = (int) ($_GET['id_brand'] ?? 0);
        if ($idBrand <= 0) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'ID de marca requerido']);
            exit();
        }
        $stmt = $this->pdo->prepare("SELECT id, name FROM model WHERE id_brand = ? ORDER BY name");
        $stmt->execute([$idBrand]);
        $models = $stmt->fetchAll(PDO::FETCH_ASSOC);
        echo json_encode(['status' => 'success', 'data' => $models]);
        exit();
    }
}
