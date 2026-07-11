<?php
namespace App\Controllers;

use App\Helpers\Auth;
use PDO;

class AdminTradeController {
    private PDO $pdo;

    public function __construct(PDO $pdo) {
        $this->pdo = $pdo;
    }

    public function handle(): void {
        Auth::requireAdmin();
        $method = $_SERVER['REQUEST_METHOD'];
        $input = $method === 'POST' ? json_decode(file_get_contents('php://input'), true) : [];
        $action = $input['action'] ?? $_GET['action'] ?? '';

        if ($method === 'GET') {
            match ($action) {
                'list' => $this->listTrades(),
                'detail' => $this->detailTrade(),
                'detail_product' => $this->detailProduct(),
                'map' => $this->mapTrades(),
                default => $this->notFound()
            };
        } elseif ($method === 'POST') {
            match ($action) {
                'create' => $this->createTrade($input),
                'update' => $this->updateTrade($input),
                'delete' => $this->deleteTrade($input),
                default => $this->notFound()
            };
        } else {
            $this->notFound();
        }
    }

    private function listTrades(): void {
        $sql = "SELECT t.id, t.name, t.address, t.id_fiscal,
                       t.phone, t.description, t.latitude, t.longitude, t.created_at,
                       (SELECT COUNT(*) FROM businessman WHERE id_trade = t.id) AS businessman_count
                FROM trade t
                ORDER BY t.name ASC";

        $rows = $this->pdo->query($sql)->fetchAll(PDO::FETCH_ASSOC);
        echo json_encode(['status' => 'success', 'data' => $rows]);
        exit();
    }

    private function detailTrade(): void {
        $id = isset($_GET['id']) ? (int) $_GET['id'] : 0;
        if ($id <= 0) $this->error(400, 'ID de comercio requerido');

        $tradeStmt = $this->pdo->prepare(
            "SELECT id, name, address, id_fiscal, phone, description, latitude, longitude, created_at FROM trade WHERE id = ?"
        );
        $tradeStmt->execute([$id]);
        $trade = $tradeStmt->fetch(PDO::FETCH_ASSOC);

        if (!$trade) {
            $this->error(404, 'Comercio no encontrado');
        }

        $sellersStmt = $this->pdo->prepare(
            "SELECT bm.id AS businessman_id, b.id AS buyer_id, b.name, b.lastname, b.email, b.phone
             FROM businessman bm
             JOIN buyer b ON bm.id_buyer = b.id
             WHERE bm.id_trade = ?
             ORDER BY b.name ASC"
        );
        $sellersStmt->execute([$id]);
        $sellers = $sellersStmt->fetchAll(PDO::FETCH_ASSOC);

        $sellerIds = array_column($sellers, 'businessman_id');
        $products = [];

        if (!empty($sellerIds)) {
            $placeholders = implode(',', array_fill(0, count($sellerIds), '?'));
            $prodStmt = $this->pdo->prepare(
                "SELECT
                    r.id, r.name, r.description,
                    b.name AS brand,
                    ft.name AS category,
                    MIN(c.price) AS price,
                    COALESCE(AVG(q.value), 0) AS avg_rating,
                    COUNT(DISTINCT q.id) AS review_count
                 FROM catalog c
                 JOIN replacement r ON c.id_replacement = r.id
                 LEFT JOIN brand b ON r.id_brand = b.id
                 LEFT JOIN Function_tec ft ON r.id_function_tec = ft.id
                 LEFT JOIN qualification q ON c.id = q.id_catalog
                 WHERE c.id_businessman IN ($placeholders)
                 GROUP BY r.id, r.name, r.description, b.name, ft.name
                 ORDER BY r.name ASC"
            );
            $prodStmt->execute($sellerIds);
            $products = $prodStmt->fetchAll(PDO::FETCH_ASSOC);
        }

        echo json_encode([
            'status' => 'success',
            'data' => [
                'trade' => $trade,
                'sellers' => $sellers,
                'products' => $products,
            ],
        ]);
        exit();
    }

    private function detailProduct(): void {
        $id = isset($_GET['id']) ? (int) $_GET['id'] : 0;
        if ($id <= 0) $this->error(400, 'ID de repuesto requerido');

        $prodStmt = $this->pdo->prepare(
            "SELECT
                r.id, r.name, r.description,
                b.name AS brand,
                ft.name AS category,
                cr.name AS criticality,
                COALESCE(AVG(q.value), 0) AS avg_rating,
                COUNT(DISTINCT q.id) AS review_count
             FROM replacement r
             LEFT JOIN brand b ON r.id_brand = b.id
             LEFT JOIN Function_tec ft ON r.id_function_tec = ft.id
             LEFT JOIN Criticality cr ON r.id_criticality = cr.id
             LEFT JOIN catalog cat ON r.id = cat.id_replacement
             LEFT JOIN qualification q ON cat.id = q.id_catalog
             WHERE r.id = ?
             GROUP BY r.id, r.name, r.description, b.name, ft.name, cr.name"
        );
        $prodStmt->execute([$id]);
        $product = $prodStmt->fetch(PDO::FETCH_ASSOC);

        if (!$product) {
            $this->error(404, 'Repuesto no encontrado');
        }

        $commentsStmt = $this->pdo->prepare(
            "SELECT cm.id, cm.message, cm.created_at,
                    b.name AS buyer_name, b.lastname AS buyer_lastname
             FROM comment cm
             JOIN buyer b ON cm.id_buyer = b.id
             JOIN catalog c ON cm.id_catalog = c.id
             WHERE c.id_replacement = ?
             ORDER BY cm.created_at DESC"
        );
        $commentsStmt->execute([$id]);
        $comments = $commentsStmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode([
            'status' => 'success',
            'data' => [
                'product' => $product,
                'comments' => $comments,
            ],
        ]);
        exit();
    }

    private function mapTrades(): void {
        $sql = "SELECT t.id, t.name, t.address, t.phone, t.latitude, t.longitude
                FROM trade t
                WHERE t.latitude IS NOT NULL AND t.longitude IS NOT NULL
                ORDER BY t.name ASC";

        $rows = $this->pdo->query($sql)->fetchAll(PDO::FETCH_ASSOC);
        echo json_encode(['status' => 'success', 'data' => $rows]);
        exit();
    }

    private function createTrade(array $input): void {
        $name = trim($input['name'] ?? '');
        if ($name === '') $this->error(400, 'El nombre del comercio es obligatorio');

        $stmt = $this->pdo->prepare(
            "INSERT INTO trade (name, address, id_fiscal, phone, description, latitude, longitude) VALUES (?, ?, ?, ?, ?, ?, ?)"
        );
        $stmt->execute([
            $name,
            trim($input['address'] ?? ''),
            trim($input['id_fiscal'] ?? ''),
            trim($input['phone'] ?? ''),
            trim($input['description'] ?? ''),
            $input['latitude'] !== null && $input['latitude'] !== '' ? (float) $input['latitude'] : null,
            $input['longitude'] !== null && $input['longitude'] !== '' ? (float) $input['longitude'] : null,
        ]);

        echo json_encode(['status' => 'success', 'message' => 'Comercio creado', 'data' => ['id' => (int) $this->pdo->lastInsertId()]]);
        exit();
    }

    private function updateTrade(array $input): void {
        $id = (int) ($input['id'] ?? 0);
        if ($id <= 0) $this->error(400, 'ID requerido');

        $stmt = $this->pdo->prepare(
            "UPDATE trade SET name = ?, address = ?, id_fiscal = ?, phone = ?, description = ?, latitude = ?, longitude = ? WHERE id = ?"
        );
        $stmt->execute([
            trim($input['name'] ?? ''),
            trim($input['address'] ?? ''),
            trim($input['id_fiscal'] ?? ''),
            trim($input['phone'] ?? ''),
            trim($input['description'] ?? ''),
            $input['latitude'] !== null && $input['latitude'] !== '' ? (float) $input['latitude'] : null,
            $input['longitude'] !== null && $input['longitude'] !== '' ? (float) $input['longitude'] : null,
            $id,
        ]);

        echo json_encode(['status' => 'success', 'message' => 'Comercio actualizado']);
        exit();
    }

    private function deleteTrade(array $input): void {
        $id = (int) ($input['id'] ?? 0);
        if ($id <= 0) $this->error(400, 'ID requerido');

        $this->pdo->prepare("DELETE FROM trade WHERE id = ?")->execute([$id]);
        echo json_encode(['status' => 'success', 'message' => 'Comercio eliminado']);
        exit();
    }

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
