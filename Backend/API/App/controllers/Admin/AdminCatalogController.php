<?php
namespace App\Controllers;

use App\Helpers\Auth;
use App\Helpers\Upload;
use PDO;

require_once __DIR__ . '/../../helpers/Upload.php';

class AdminCatalogController {
    private PDO $pdo;

    public function __construct(PDO $pdo) {
        $this->pdo = $pdo;
    }

    public function handle(): void {
        Auth::requireAdmin();
        $method = $_SERVER['REQUEST_METHOD'];
        $action = $_GET['action'] ?? '';

        if ($method === 'POST' && $action === 'upload_image') {
            $this->uploadImage();
            return;
        }

        if ($method === 'GET') {
            match ($action) {
                'list'              => $this->listReplacements(),
                'list_brands'       => $this->listBrands(),
                'list_categories'   => $this->listCategories(),
                'list_criticalities'=> $this->listCriticalities(),
                'list_models'       => $this->listModels(),
                default             => $this->notFound()
            };
        } elseif ($method === 'POST') {
            $input = json_decode(file_get_contents('php://input'), true);
            $action = $input['action'] ?? $_GET['action'] ?? '';

            match ($action) {
                'create'             => $this->createReplacement($input),
                'update'             => $this->updateReplacement($input),
                'delete'             => $this->deleteReplacement($input),
                'create_brand'       => $this->createBrand($input),
                'update_brand'       => $this->updateBrand($input),
                'delete_brand'       => $this->deleteBrand($input),
                'create_category'    => $this->createCategory($input),
                'update_category'    => $this->updateCategory($input),
                'delete_category'    => $this->deleteCategory($input),
                'create_criticality' => $this->createCriticality($input),
                'update_criticality' => $this->updateCriticality($input),
                'delete_criticality' => $this->deleteCriticality($input),
                'create_model'       => $this->createModel($input),
                'update_model'       => $this->updateModel($input),
                'delete_model'       => $this->deleteModel($input),
                default              => $this->notFound()
            };
        } else {
            $this->notFound();
        }
    }

    private function uploadImage(): void {
        $replacementId = (int) ($_POST['replacement_id'] ?? 0);
        if ($replacementId <= 0) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'ID de repuesto requerido']);
            exit();
        }

        $check = $this->pdo->prepare("SELECT id, image_url FROM replacement WHERE id = ?");
        $check->execute([$replacementId]);
        $existing = $check->fetch(PDO::FETCH_ASSOC);
        if (!$existing) {
            http_response_code(404);
            echo json_encode(['status' => 'error', 'message' => 'Repuesto no encontrado']);
            exit();
        }

        if (!isset($_FILES['image']) || $_FILES['image']['error'] === UPLOAD_ERR_NO_FILE) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'No se envió ninguna imagen']);
            exit();
        }

        $result = Upload::uploadImage($_FILES['image']);
        if (!$result['success']) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => $result['message']]);
            exit();
        }

        if ($existing['image_url']) {
            Upload::deleteImage($existing['image_url']);
        }

        $updateStmt = $this->pdo->prepare("UPDATE replacement SET image_url = ? WHERE id = ?");
        $updateStmt->execute([$result['path'], $replacementId]);

        $baseUrl = Upload::getBaseUrl();
        echo json_encode([
            'status' => 'success',
            'message' => 'Imagen subida correctamente',
            'data' => ['image_url' => $result['path'], 'full_url' => $baseUrl . $result['path']],
        ]);
        exit();
    }

    // ─── Replacements ───────────────────────────────────

    private function listReplacements(): void {
        $sql = "SELECT r.id, r.name, r.description, r.image_url,
                       b.id AS brand_id, b.name AS brand,
                       ft.id AS category_id, ft.name AS category,
                       cr.id AS criticality_id, cr.name AS criticality
                FROM replacement r
                LEFT JOIN brand b ON r.id_brand = b.id
                LEFT JOIN Function_tec ft ON r.id_function_tec = ft.id
                LEFT JOIN Criticality cr ON r.id_criticality = cr.id
                ORDER BY r.name ASC";

        $stmt = $this->pdo->query($sql);
        $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode(['status' => 'success', 'data' => $rows]);
        exit();
    }

    private function createReplacement(array $input): void {
        $name = trim($input['name'] ?? '');
        if ($name === '') {
            $this->error(400, 'El nombre del repuesto es obligatorio');
        }

        $stmt = $this->pdo->prepare(
            "INSERT INTO replacement (name, id_function_tec, id_brand, id_criticality, description) VALUES (?, ?, ?, ?, ?)"
        );
        $stmt->execute([
            $name,
            (int) ($input['id_function_tec'] ?? 0) ?: null,
            (int) ($input['id_brand'] ?? 0) ?: null,
            (int) ($input['id_criticality'] ?? 0) ?: null,
            trim($input['description'] ?? ''),
        ]);

        echo json_encode(['status' => 'success', 'message' => 'Repuesto creado', 'data' => ['id' => (int) $this->pdo->lastInsertId()]]);
        exit();
    }

    private function updateReplacement(array $input): void {
        $id = (int) ($input['id'] ?? 0);
        if ($id <= 0) $this->error(400, 'ID requerido');

        $currentStmt = $this->pdo->prepare("SELECT image_url FROM replacement WHERE id = ?");
        $currentStmt->execute([$id]);
        $current = $currentStmt->fetch(PDO::FETCH_ASSOC);

        $stmt = $this->pdo->prepare(
            "UPDATE replacement SET name = ?, id_function_tec = ?, id_brand = ?, id_criticality = ?, description = ? WHERE id = ?"
        );
        $stmt->execute([
            trim($input['name'] ?? ''),
            (int) ($input['id_function_tec'] ?? 0) ?: null,
            (int) ($input['id_brand'] ?? 0) ?: null,
            (int) ($input['id_criticality'] ?? 0) ?: null,
            trim($input['description'] ?? ''),
            $id,
        ]);

        $imageUrl = $current ? $current['image_url'] : null;
        echo json_encode(['status' => 'success', 'message' => 'Repuesto actualizado', 'data' => ['image_url' => $imageUrl]]);
        exit();
    }

    private function deleteReplacement(array $input): void {
        $id = (int) ($input['id'] ?? 0);
        if ($id <= 0) $this->error(400, 'ID requerido');

        $this->pdo->prepare("DELETE FROM replacement WHERE id = ?")->execute([$id]);
        echo json_encode(['status' => 'success', 'message' => 'Repuesto eliminado']);
        exit();
    }

    // ─── Brands ─────────────────────────────────────────

    private function listBrands(): void {
        $sql = "SELECT b.id, b.name, b.description,
                       (SELECT COUNT(*) FROM replacement WHERE id_brand = b.id) AS replacement_count
                FROM brand b ORDER BY b.name ASC";
        $rows = $this->pdo->query($sql)->fetchAll(PDO::FETCH_ASSOC);
        echo json_encode(['status' => 'success', 'data' => $rows]);
        exit();
    }

    private function createBrand(array $input): void {
        $name = trim($input['name'] ?? '');
        if ($name === '') $this->error(400, 'El nombre de la marca es obligatorio');

        $this->pdo->prepare("INSERT INTO brand (name, description) VALUES (?, ?)")->execute([
            $name, trim($input['description'] ?? '')
        ]);
        echo json_encode(['status' => 'success', 'message' => 'Marca creada', 'data' => ['id' => (int) $this->pdo->lastInsertId()]]);
        exit();
    }

    private function updateBrand(array $input): void {
        $id = (int) ($input['id'] ?? 0);
        if ($id <= 0) $this->error(400, 'ID requerido');

        $this->pdo->prepare("UPDATE brand SET name = ?, description = ? WHERE id = ?")->execute([
            trim($input['name'] ?? ''), trim($input['description'] ?? ''), $id
        ]);
        echo json_encode(['status' => 'success', 'message' => 'Marca actualizada']);
        exit();
    }

    private function deleteBrand(array $input): void {
        $id = (int) ($input['id'] ?? 0);
        if ($id <= 0) $this->error(400, 'ID requerido');

        $this->pdo->prepare("DELETE FROM brand WHERE id = ?")->execute([$id]);
        echo json_encode(['status' => 'success', 'message' => 'Marca eliminada']);
        exit();
    }

    // ─── Categories (Function_tec) ──────────────────────

    private function listCategories(): void {
        $sql = "SELECT ft.id, ft.name, ft.description,
                       (SELECT COUNT(*) FROM replacement WHERE id_function_tec = ft.id) AS replacement_count
                FROM Function_tec ft ORDER BY ft.name ASC";
        $rows = $this->pdo->query($sql)->fetchAll(PDO::FETCH_ASSOC);
        echo json_encode(['status' => 'success', 'data' => $rows]);
        exit();
    }

    private function createCategory(array $input): void {
        $name = trim($input['name'] ?? '');
        if ($name === '') $this->error(400, 'El nombre de la categoría es obligatorio');

        $this->pdo->prepare("INSERT INTO Function_tec (name, description) VALUES (?, ?)")->execute([
            $name, trim($input['description'] ?? '')
        ]);
        echo json_encode(['status' => 'success', 'message' => 'Categoría creada', 'data' => ['id' => (int) $this->pdo->lastInsertId()]]);
        exit();
    }

    private function updateCategory(array $input): void {
        $id = (int) ($input['id'] ?? 0);
        if ($id <= 0) $this->error(400, 'ID requerido');

        $this->pdo->prepare("UPDATE Function_tec SET name = ?, description = ? WHERE id = ?")->execute([
            trim($input['name'] ?? ''), trim($input['description'] ?? ''), $id
        ]);
        echo json_encode(['status' => 'success', 'message' => 'Categoría actualizada']);
        exit();
    }

    private function deleteCategory(array $input): void {
        $id = (int) ($input['id'] ?? 0);
        if ($id <= 0) $this->error(400, 'ID requerido');

        $this->pdo->prepare("DELETE FROM Function_tec WHERE id = ?")->execute([$id]);
        echo json_encode(['status' => 'success', 'message' => 'Categoría eliminada']);
        exit();
    }

    // ─── Criticalities ──────────────────────────────────

    private function listCriticalities(): void {
        $sql = "SELECT c.id, c.name, c.description,
                       (SELECT COUNT(*) FROM replacement WHERE id_criticality = c.id) AS replacement_count
                FROM Criticality c ORDER BY c.name ASC";
        $rows = $this->pdo->query($sql)->fetchAll(PDO::FETCH_ASSOC);
        echo json_encode(['status' => 'success', 'data' => $rows]);
        exit();
    }

    private function createCriticality(array $input): void {
        $name = trim($input['name'] ?? '');
        if ($name === '') $this->error(400, 'El nombre de la criticidad es obligatorio');

        $this->pdo->prepare("INSERT INTO Criticality (name, description) VALUES (?, ?)")->execute([
            $name, trim($input['description'] ?? '')
        ]);
        echo json_encode(['status' => 'success', 'message' => 'Criticidad creada', 'data' => ['id' => (int) $this->pdo->lastInsertId()]]);
        exit();
    }

    private function updateCriticality(array $input): void {
        $id = (int) ($input['id'] ?? 0);
        if ($id <= 0) $this->error(400, 'ID requerido');

        $this->pdo->prepare("UPDATE Criticality SET name = ?, description = ? WHERE id = ?")->execute([
            trim($input['name'] ?? ''), trim($input['description'] ?? ''), $id
        ]);
        echo json_encode(['status' => 'success', 'message' => 'Criticidad actualizada']);
        exit();
    }

    private function deleteCriticality(array $input): void {
        $id = (int) ($input['id'] ?? 0);
        if ($id <= 0) $this->error(400, 'ID requerido');

        $this->pdo->prepare("DELETE FROM Criticality WHERE id = ?")->execute([$id]);
        echo json_encode(['status' => 'success', 'message' => 'Criticidad eliminada']);
        exit();
    }

    // ─── Models ─────────────────────────────────────────

    private function listModels(): void {
        $idBrand = (int) ($_GET['id_brand'] ?? 0);

        $sql = "SELECT m.id, m.name, m.description, m.id_brand, b.name AS brand_name
                FROM model m
                LEFT JOIN brand b ON m.id_brand = b.id";

        $params = [];
        if ($idBrand > 0) {
            $sql .= " WHERE m.id_brand = ?";
            $params[] = $idBrand;
        }
        $sql .= " ORDER BY b.name ASC, m.name ASC";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute($params);
        $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode(['status' => 'success', 'data' => $rows]);
        exit();
    }

    private function createModel(array $input): void {
        $name = trim($input['name'] ?? '');
        $idBrand = (int) ($input['id_brand'] ?? 0);
        if ($name === '' || $idBrand <= 0) $this->error(400, 'Nombre del modelo y marca son obligatorios');

        $this->pdo->prepare("INSERT INTO model (name, description, id_brand) VALUES (?, ?, ?)")->execute([
            $name, trim($input['description'] ?? ''), $idBrand
        ]);
        echo json_encode(['status' => 'success', 'message' => 'Modelo creado', 'data' => ['id' => (int) $this->pdo->lastInsertId()]]);
        exit();
    }

    private function updateModel(array $input): void {
        $id = (int) ($input['id'] ?? 0);
        if ($id <= 0) $this->error(400, 'ID requerido');

        $this->pdo->prepare("UPDATE model SET name = ?, description = ?, id_brand = ? WHERE id = ?")->execute([
            trim($input['name'] ?? ''), trim($input['description'] ?? ''), (int) ($input['id_brand'] ?? 0), $id
        ]);
        echo json_encode(['status' => 'success', 'message' => 'Modelo actualizado']);
        exit();
    }

    private function deleteModel(array $input): void {
        $id = (int) ($input['id'] ?? 0);
        if ($id <= 0) $this->error(400, 'ID requerido');

        $this->pdo->prepare("DELETE FROM model WHERE id = ?")->execute([$id]);
        echo json_encode(['status' => 'success', 'message' => 'Modelo eliminado']);
        exit();
    }

    // ─── Helpers ────────────────────────────────────────

    private function notFound(): void {
        http_response_code(404);
        echo json_encode(['status' => 'error', 'message' => 'Acción no válida']);
        exit();
    }

    private function error(int $code, string $message): void {
        http_response_code($code);
        echo json_encode(['status' => 'error', 'message' => $message]);
        exit();
    }
}
