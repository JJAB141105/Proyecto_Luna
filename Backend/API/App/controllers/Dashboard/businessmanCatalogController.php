<?php
namespace App\Controllers;

use App\Models\Catalog;
use App\Models\Replacement;
use PDO;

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
        $method = $_SERVER['REQUEST_METHOD'];
        $input = $this->getInput();
        $action = $_GET['action'] ?? $input['action'] ?? '';

        switch (true) {
            case $method === 'GET' && $action === 'list':
                $this->listCatalog();
                break;
            case $method === 'POST' && $action === 'create':
                $this->createCatalogItem();
                break;
            case $method === 'POST' && $action === 'update':
                $this->updateCatalogItem();
                break;
            case $method === 'POST' && $action === 'delete':
                $this->deleteCatalogItem();
                break;
            case $method === 'GET' && $action === 'available_replacements':
                $this->availableReplacements();
                break;
            default:
                http_response_code(404);
                echo json_encode(['status' => 'error', 'message' => 'Acción no válida']);
                break;
        }
    }

    private function getBusinessmanId(): int {
        $id = (int) ($_GET['user_id'] ?? 0);
        if ($id <= 0) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'ID de comerciante requerido']);
            exit();
        }
        return $id;
    }

    private function listCatalog(): void {
        $businessmanId = $this->getBusinessmanId();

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
                    b.name AS brand_name, ft.name AS category,
                    COALESCE(AVG(q.value), 0) AS avg_rating,
                    COUNT(DISTINCT q.id) AS review_count
             FROM catalog c
             JOIN replacement r ON c.id_replacement = r.id
             LEFT JOIN brand b ON r.id_brand = b.id
             LEFT JOIN Function_tec ft ON r.id_function_tec = ft.id
             LEFT JOIN qualification q ON q.id_catalog = c.id
             WHERE c.id_businessman = ?
             GROUP BY c.id, c.price, c.last_update, r.id, r.name, b.name, ft.name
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

    private function createCatalogItem(): void {
        $input = $this->getInput();
        $businessmanId = (int) ($input['user_id'] ?? 0);
        $replacementId = (int) ($input['id_replacement'] ?? 0);
        $price = (float) ($input['price'] ?? 0);

        if ($businessmanId <= 0 || $replacementId <= 0 || $price <= 0) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'Datos inválidos: user_id, id_replacement y price requeridos']);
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

    private function updateCatalogItem(): void {
        $input = $this->getInput();
        $id = (int) ($input['id'] ?? 0);
        $price = (float) ($input['price'] ?? 0);
        $businessmanId = (int) ($input['user_id'] ?? 0);

        if ($id <= 0 || $price <= 0 || $businessmanId <= 0) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'ID, precio y comerciante requeridos']);
            exit();
        }

        $stmt = $this->pdo->prepare("UPDATE catalog SET price = ? WHERE id = ? AND id_businessman = ?");
        $stmt->execute([$price, $id, $businessmanId]);

        echo json_encode(['status' => 'success', 'message' => 'Precio actualizado correctamente']);
        exit();
    }

    private function deleteCatalogItem(): void {
        $input = $this->getInput();
        $id = (int) ($input['id'] ?? 0);
        $businessmanId = (int) ($input['user_id'] ?? 0);

        if ($id <= 0 || $businessmanId <= 0) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'ID de catálogo y comerciante requeridos']);
            exit();
        }

        $stmt = $this->pdo->prepare("DELETE FROM catalog WHERE id = ? AND id_businessman = ?");
        $stmt->execute([$id, $businessmanId]);

        echo json_encode(['status' => 'success', 'message' => 'Repuesto eliminado del catálogo']);
        exit();
    }

    private function availableReplacements(): void {
        $businessmanId = $this->getBusinessmanId();

        $stmt = $this->pdo->prepare(
            "SELECT r.id, r.name, b.name AS brand, ft.name AS category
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
