<?php
namespace App\Controllers;

use App\Helpers\Auth;
use App\Helpers\Upload;
use App\Models\Catalog;
use App\Models\Replacement;
use PDO;

require_once __DIR__ . '/../../helpers/Upload.php';

require_once __DIR__ . '/../../models/catalog.php';
require_once __DIR__ . '/../../models/replacement.php';

class BusinessmanCatalogController {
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
        $businessmanId = (int) $session['user_id'];

        $method = $_SERVER['REQUEST_METHOD'];
        $action = $_GET['action'] ?? '';

        if ($method === 'POST' && $action === 'upload_image') {
            $this->uploadImage($businessmanId);
            return;
        }

        $input = $this->getInput();
        $action = $input['action'] ?? $action;

        switch (true) {
            case $method === 'GET' && $action === 'list':
                $this->listCatalog($businessmanId);
                break;
            case $method === 'POST' && $action === 'create':
                $this->createCatalogItem($businessmanId);
                break;
            case $method === 'POST' && $action === 'update':
                $this->updateCatalogItem($businessmanId);
                break;
            case $method === 'POST' && $action === 'update_item':
                $this->updateCatalogItemFull($businessmanId);
                break;
            case $method === 'POST' && $action === 'delete':
                $this->deleteCatalogItem($businessmanId);
                break;
            case $method === 'GET' && $action === 'available_replacements':
                $this->availableReplacements($businessmanId);
                break;
            default:
                http_response_code(404);
                echo json_encode(['status' => 'error', 'message' => 'Acción no válida']);
                break;
        }
    }

    private function listCatalog(int $businessmanId): void {

        $page = max(1, (int) ($_GET['page'] ?? 1));
        $limit = max(1, min(100, (int) ($_GET['limit'] ?? 10)));
        $offset = ($page - 1) * $limit;

        $countStmt = $this->pdo->prepare(
            "SELECT COUNT(*) FROM (
                SELECT c.id
                FROM catalog c
                WHERE c.id_businessman = ?
                GROUP BY c.id
            ) AS sub"
        );
        $countStmt->bindValue(1, $businessmanId, PDO::PARAM_INT);
        $countStmt->execute();
        $total = (int) $countStmt->fetchColumn();

        $stmt = $this->pdo->prepare(
            "SELECT c.id, c.price, c.last_update,
                    r.id AS replacement_id, r.name AS replacement_name,
                    r.image_url,
                    b.name AS brand_name, ft.name AS category,
                    COALESCE(AVG(q.value), 0) AS avg_rating,
                    COUNT(DISTINCT q.id) AS review_count
             FROM catalog c
             JOIN replacement r ON c.id_replacement = r.id
             LEFT JOIN brand b ON r.id_brand = b.id
             LEFT JOIN Function_tec ft ON r.id_function_tec = ft.id
             LEFT JOIN qualification q ON q.id_catalog = c.id
             WHERE c.id_businessman = ?
             GROUP BY c.id, c.price, c.last_update, r.id, r.name, r.image_url, b.name, ft.name
             ORDER BY c.last_update DESC
             LIMIT ? OFFSET ?"
        );
        $stmt->bindValue(1, $businessmanId, PDO::PARAM_INT);
        $stmt->bindValue(2, $limit, PDO::PARAM_INT);
        $stmt->bindValue(3, $offset, PDO::PARAM_INT);
        $stmt->execute();
        $items = $stmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode([
            'status' => 'success',
            'data' => array_map(fn($item) => [
                'id'               => (int) $item['id'],
                'replacement_id'   => (int) $item['replacement_id'],
                'replacement_name' => $item['replacement_name'],
                'image_url'        => $item['image_url'] ?? null,
                'brand'            => $item['brand_name'],
                'category'         => $item['category'],
                'price'            => round((float) $item['price'], 2),
                'rating'           => round((float) $item['avg_rating'], 1),
                'reviews'          => (int) $item['review_count'],
                'last_update'      => $item['last_update'],
            ], $items),
            'meta' => [
                'total' => $total,
                'page' => $page,
                'limit' => $limit,
            ],
        ]);
        exit();
    }

    private function createCatalogItem(int $businessmanId): void {
        $input = $this->getInput();
        $replacementId = (int) ($input['id_replacement'] ?? 0);
        $price = (float) ($input['price'] ?? 0);

        if ($replacementId <= 0 || $price <= 0) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'Datos inválidos: id_replacement y price requeridos']);
            exit();
        }

        $check = $this->pdo->prepare("SELECT id FROM catalog WHERE id_businessman = ? AND id_replacement = ?");
        $check->execute([$businessmanId, $replacementId]);
        if ($check->fetch()) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'Este repuesto ya está en tu catálogo']);
            exit();
        }

        $stmt = $this->pdo->prepare("INSERT INTO catalog (id_businessman, id_replacement, price) VALUES (?, ?, ?)");
        $stmt->execute([$businessmanId, $replacementId, $price]);

        echo json_encode([
            'status' => 'success',
            'message' => 'Repuesto agregado al catálogo',
            'data' => ['id' => (int) $this->pdo->lastInsertId()],
        ]);
        exit();
    }

    private function updateCatalogItem(int $businessmanId): void {
        $input = $this->getInput();
        $id = (int) ($input['id'] ?? 0);
        $price = (float) ($input['price'] ?? 0);

        if ($id <= 0 || $price <= 0) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'ID y precio requeridos']);
            exit();
        }

        $stmt = $this->pdo->prepare("UPDATE catalog SET price = ? WHERE id = ? AND id_businessman = ?");
        $stmt->execute([$price, $id, $businessmanId]);

        echo json_encode(['status' => 'success', 'message' => 'Precio actualizado correctamente']);
        exit();
    }

    private function deleteCatalogItem(int $businessmanId): void {
        $input = $this->getInput();
        $id = (int) ($input['id'] ?? 0);

        if ($id <= 0) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'ID de catálogo requerido']);
            exit();
        }

        $stmt = $this->pdo->prepare("DELETE FROM catalog WHERE id = ? AND id_businessman = ?");
        $stmt->execute([$id, $businessmanId]);

        echo json_encode(['status' => 'success', 'message' => 'Repuesto eliminado del catálogo']);
        exit();
    }

    private function updateCatalogItemFull(int $businessmanId): void {
        $input = $this->getInput();
        $catalogId = (int) ($input['id'] ?? 0);
        $price = (float) ($input['price'] ?? 0);
        $newReplacementId = (int) ($input['id_replacement'] ?? 0);

        if ($catalogId <= 0) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'ID de catálogo requerido']);
            exit();
        }

        $catStmt = $this->pdo->prepare(
            "SELECT c.id, c.id_replacement FROM catalog c WHERE c.id = ? AND c.id_businessman = ?"
        );
        $catStmt->execute([$catalogId, $businessmanId]);
        $catalog = $catStmt->fetch(PDO::FETCH_ASSOC);

        if (!$catalog) {
            http_response_code(404);
            echo json_encode(['status' => 'error', 'message' => 'Elemento de catálogo no encontrado']);
            exit();
        }

        if ($price > 0) {
            $updatePrice = $this->pdo->prepare("UPDATE catalog SET price = ? WHERE id = ?");
            $updatePrice->execute([$price, $catalogId]);
        }

        if ($newReplacementId > 0 && $newReplacementId !== (int) $catalog['id_replacement']) {
            $existsStmt = $this->pdo->prepare("SELECT id FROM replacement WHERE id = ?");
            $existsStmt->execute([$newReplacementId]);
            if ($existsStmt->fetch()) {
                $dupStmt = $this->pdo->prepare(
                    "SELECT id FROM catalog WHERE id_replacement = ? AND id_businessman = ? AND id != ?"
                );
                $dupStmt->execute([$newReplacementId, $businessmanId, $catalogId]);
                if (!$dupStmt->fetch()) {
                    $updateRep = $this->pdo->prepare("UPDATE catalog SET id_replacement = ? WHERE id = ?");
                    $updateRep->execute([$newReplacementId, $catalogId]);
                }
            }
        }

        $finalStmt = $this->pdo->prepare("SELECT id_replacement FROM catalog WHERE id = ?");
        $finalStmt->execute([$catalogId]);
        $finalRow = $finalStmt->fetch(PDO::FETCH_ASSOC);
        $finalReplacementId = (int) ($finalRow['id_replacement'] ?? $catalog['id_replacement']);

        $imgStmt = $this->pdo->prepare("SELECT image_url FROM replacement WHERE id = ?");
        $imgStmt->execute([$finalReplacementId]);
        $imgRow = $imgStmt->fetch(PDO::FETCH_ASSOC);

        echo json_encode([
            'status' => 'success',
            'message' => 'Elemento actualizado correctamente',
            'data' => ['image_url' => $imgRow['image_url'] ?? null],
        ]);
        exit();
    }

    private function uploadImage(int $businessmanId): void {
        $catalogId = (int) ($_POST['catalog_id'] ?? 0);
        if ($catalogId <= 0) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'ID de catálogo requerido']);
            exit();
        }

        $catStmt = $this->pdo->prepare(
            "SELECT c.id, c.id_replacement FROM catalog c WHERE c.id = ? AND c.id_businessman = ?"
        );
        $catStmt->execute([$catalogId, $businessmanId]);
        $catalog = $catStmt->fetch(PDO::FETCH_ASSOC);

        if (!$catalog) {
            http_response_code(404);
            echo json_encode(['status' => 'error', 'message' => 'Elemento de catálogo no encontrado']);
            exit();
        }

        $replacementId = (int) $catalog['id_replacement'];

        $check = $this->pdo->prepare("SELECT image_url FROM replacement WHERE id = ?");
        $check->execute([$replacementId]);
        $existing = $check->fetch(PDO::FETCH_ASSOC);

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

        if ($existing && $existing['image_url']) {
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

    private function availableReplacements(int $businessmanId): void {

        $stmt = $this->pdo->prepare(
            "SELECT r.id, r.name, r.image_url, b.name AS brand, ft.name AS category
             FROM replacement r
             LEFT JOIN brand b ON r.id_brand = b.id
             LEFT JOIN Function_tec ft ON r.id_function_tec = ft.id
             WHERE r.id NOT IN (
                 SELECT id_replacement FROM catalog WHERE id_businessman = ?
             )
             ORDER BY r.name ASC"
        );
        $stmt->execute([$businessmanId]);
        $items = $stmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode([
            'status' => 'success',
            'data' => $items,
        ]);
        exit();
    }
}
