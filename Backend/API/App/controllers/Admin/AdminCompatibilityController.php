<?php
namespace App\Controllers;

use App\Helpers\Auth;
use PDO;

class AdminCompatibilityController {
    private PDO $pdo;

    public function __construct(PDO $pdo) {
        $this->pdo = $pdo;
    }

    public function handle(): void {
        Auth::requireAdmin();
        $method = $_SERVER['REQUEST_METHOD'];
        $action = $_GET['action'] ?? '';

        if ($method === 'GET') {
            match ($action) {
                'list' => $this->listCompatibilities(),
                default => $this->notFound()
            };
        } elseif ($method === 'POST') {
            $input = json_decode(file_get_contents('php://input'), true);
            $action = $input['action'] ?? $_GET['action'] ?? '';

            match ($action) {
                'create' => $this->createCompatibility($input),
                'delete' => $this->deleteCompatibility($input),
                default => $this->notFound()
            };
        } else {
            $this->notFound();
        }
    }

    private function listCompatibilities(): void {
        $idReplacement = (int) ($_GET['id_replacement'] ?? 0);

        $sql = "SELECT cp.id, cp.start_year, cp.end_year,
                       r.id AS replacement_id, r.name AS replacement_name,
                       b.id AS brand_id, b.name AS brand_name,
                       m.id AS model_id, m.name AS model_name
                FROM compatibility cp
                JOIN replacement r ON cp.id_replacement = r.id
                JOIN model m ON cp.id_model = m.id
                JOIN brand b ON m.id_brand = b.id";

        $params = [];
        if ($idReplacement > 0) {
            $sql .= " WHERE cp.id_replacement = ?";
            $params[] = $idReplacement;
        }
        $sql .= " ORDER BY r.name ASC, b.name ASC, m.name ASC";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute($params);
        $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode(['status' => 'success', 'data' => $rows]);
        exit();
    }

    private function createCompatibility(array $input): void {
        $idReplacement = (int) ($input['id_replacement'] ?? 0);
        $idModel = (int) ($input['id_model'] ?? 0);
        $startYear = (int) ($input['start_year'] ?? 0);
        $endYear = (int) ($input['end_year'] ?? 0);

        if ($idReplacement <= 0 || $idModel <= 0 || $startYear <= 0 || $endYear <= 0) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'Todos los campos son obligatorios y deben ser valores positivos']);
            exit();
        }

        if ($startYear > $endYear) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'El año de inicio no puede ser mayor al año de fin']);
            exit();
        }

        $checkRep = $this->pdo->prepare("SELECT id FROM replacement WHERE id = ?");
        $checkRep->execute([$idReplacement]);
        if (!$checkRep->fetch()) {
            http_response_code(404);
            echo json_encode(['status' => 'error', 'message' => 'El repuesto no existe']);
            exit();
        }

        $checkModel = $this->pdo->prepare("SELECT id FROM model WHERE id = ?");
        $checkModel->execute([$idModel]);
        if (!$checkModel->fetch()) {
            http_response_code(404);
            echo json_encode(['status' => 'error', 'message' => 'El modelo de vehículo no existe']);
            exit();
        }

        $check = $this->pdo->prepare(
            "SELECT id FROM compatibility WHERE id_replacement = ? AND id_model = ? AND start_year = ? AND end_year = ?"
        );
        $check->execute([$idReplacement, $idModel, $startYear, $endYear]);
        if ($check->fetch()) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'Esta compatibilidad ya está registrada']);
            exit();
        }

        $stmt = $this->pdo->prepare(
            "INSERT INTO compatibility (id_replacement, id_model, start_year, end_year) VALUES (?, ?, ?, ?)"
        );
        $stmt->execute([$idReplacement, $idModel, $startYear, $endYear]);

        echo json_encode([
            'status' => 'success',
            'message' => 'Compatibilidad asociada correctamente',
            'data' => ['id' => (int) $this->pdo->lastInsertId()]
        ]);
        exit();
    }

    private function deleteCompatibility(array $input): void {
        $id = (int) ($input['id'] ?? 0);
        if ($id <= 0) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'ID de compatibilidad requerido']);
            exit();
        }

        $stmt = $this->pdo->prepare("DELETE FROM compatibility WHERE id = ?");
        $stmt->execute([$id]);

        echo json_encode(['status' => 'success', 'message' => 'Compatibilidad eliminada correctamente']);
        exit();
    }

    private function notFound(): void {
        http_response_code(404);
        echo json_encode(['status' => 'error', 'message' => 'Acción no válida']);
        exit();
    }
}
