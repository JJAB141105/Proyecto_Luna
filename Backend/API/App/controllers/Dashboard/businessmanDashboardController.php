<?php
namespace App\Controllers;

use PDO;

class BusinessmanDashboardController {
    private PDO $pdo;

    public function __construct(PDO $pdo) {
        $this->pdo = $pdo;
    }

    public function handle(): void {
        $method = $_SERVER['REQUEST_METHOD'];
        $action = $_GET['action'] ?? '';

        switch (true) {
            case $method === 'GET' && $action === 'overview':
                $this->overview();
                break;
            case $method === 'GET' && $action === 'reviews':
                $this->reviews();
                break;
            case $method === 'GET' && $action === 'sales':
                $this->sales();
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

    private function overview(): void {
        $businessmanId = $this->getBusinessmanId();
        $dateFrom = $_GET['from'] ?? null;
        $dateTo = $_GET['to'] ?? null;

        $profileStmt = $this->pdo->prepare(
            "SELECT bm.id, b.name, b.lastname, b.email, b.phone,
                    t.name AS trade_name, t.address AS trade_address, t.id_fiscal
             FROM businessman bm
             JOIN buyer b ON bm.id_buyer = b.id
             LEFT JOIN trade t ON bm.id_trade = t.id
             WHERE bm.id = ?"
        );
        $profileStmt->execute([$businessmanId]);
        $profile = $profileStmt->fetch(PDO::FETCH_ASSOC);

        if (!$profile) {
            http_response_code(404);
            echo json_encode(['status' => 'error', 'message' => 'Comerciante no encontrado']);
            exit();
        }

        $catalogSql = "SELECT c.id, c.price, c.last_update,
                    r.id AS replacement_id, r.name AS replacement_name,
                    br.name AS brand_name, ft.name AS category,
                    COALESCE(AVG(q.value), 0) AS avg_rating,
                    COUNT(DISTINCT q.id) AS review_count
             FROM catalog c
             JOIN replacement r ON c.id_replacement = r.id
             LEFT JOIN brand br ON r.id_brand = br.id
             LEFT JOIN Function_tec ft ON r.id_function_tec = ft.id
             LEFT JOIN qualification q ON q.id_catalog = c.id
             WHERE c.id_businessman = ?";
        $catalogParams = [$businessmanId];

        if ($dateFrom) {
            $catalogSql .= " AND c.last_update >= ?";
            $catalogParams[] = $dateFrom;
        }
        if ($dateTo) {
            $catalogSql .= " AND c.last_update <= ?";
            $catalogParams[] = $dateTo . ' 23:59:59';
        }

        $catalogSql .= " GROUP BY c.id, c.price, c.last_update, r.id, r.name, br.name, ft.name
                         ORDER BY c.last_update DESC";

        $catalogStmt = $this->pdo->prepare($catalogSql);
        $catalogStmt->execute($catalogParams);
        $catalog = $catalogStmt->fetchAll(PDO::FETCH_ASSOC);

        $salesStmt = $this->pdo->prepare(
            "SELECT COALESCE(SUM(s.quantity), 0) as total_orders,
                    COALESCE(SUM(s.quantity * c.price), 0) as total_revenue
             FROM sale s
             JOIN catalog c ON s.id_catalog = c.id
             WHERE c.id_businessman = ?"
        );
        $salesStmt->execute([$businessmanId]);
        $salesRow = $salesStmt->fetch(PDO::FETCH_ASSOC);
        $totalOrders = (int) $salesRow['total_orders'];
        $totalRevenue = round((float) $salesRow['total_revenue'], 2);

        echo json_encode([
            'status' => 'success',
            'data'   => [
                'profile' => [
                    'id'            => (int) $profile['id'],
                    'name'          => trim($profile['name'] . ' ' . $profile['lastname']),
                    'email'         => $profile['email'],
                    'phone'         => $profile['phone'],
                    'trade_name'    => $profile['trade_name'],
                    'trade_address' => $profile['trade_address'],
                    'id_fiscal'     => $profile['id_fiscal'],
                ],
                'stats' => [
                    'catalog_items' => count($catalog),
                    'total_value'   => round($totalRevenue, 2),
                    'total_orders'  => $totalOrders,
                    'avg_rating'    => count($catalog)
                        ? round(array_sum(array_column($catalog, 'avg_rating')) / count($catalog), 1)
                        : 0,
                ],
                'catalog' => array_map(fn($item) => [
                    'id'               => (int) $item['id'],
                    'replacement_id'   => (int) $item['replacement_id'],
                    'replacement_name' => $item['replacement_name'],
                    'brand'            => $item['brand_name'],
                    'category'         => $item['category'],
                    'price'            => round((float) $item['price'], 2),
                    'rating'           => round((float) $item['avg_rating'], 1),
                    'reviews'          => (int) $item['review_count'],
                    'last_update'      => $item['last_update'],
                ], $catalog),
            ],
        ]);
        exit();
    }

    private function sales(): void {
        $businessmanId = $this->getBusinessmanId();
        $dateFrom = $_GET['from'] ?? null;
        $dateTo = $_GET['to'] ?? null;

        $sql = "SELECT DATE(s.sale_date) as sale_date, SUM(s.quantity) as count, SUM(s.quantity * c.price) as revenue
                FROM sale s
                JOIN catalog c ON s.id_catalog = c.id
                WHERE c.id_businessman = ?";
        $params = [$businessmanId];

        if ($dateFrom) {
            $sql .= " AND s.sale_date >= ?";
            $params[] = $dateFrom;
        }
        if ($dateTo) {
            $sql .= " AND s.sale_date <= ?";
            $params[] = $dateTo . ' 23:59:59';
        }

        $sql .= " GROUP BY DATE(s.sale_date) ORDER BY sale_date ASC LIMIT 31";

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute($params);
        $daily = $stmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode([
            'status' => 'success',
            'data' => array_map(fn($d) => [
                'date'    => $d['sale_date'],
                'count'   => (int) $d['count'],
                'revenue' => round((float) $d['revenue'], 2),
            ], $daily),
        ]);
        exit();
    }

    private function reviews(): void {
        $businessmanId = $this->getBusinessmanId();

        $stmt = $this->pdo->prepare(
            "SELECT q.id, q.value, q.last_update,
                    b.name AS buyer_name, b.lastname AS buyer_lastname,
                    r.name AS replacement_name, c.id AS catalog_id
             FROM qualification q
             JOIN catalog c ON q.id_catalog = c.id
             JOIN buyer b ON q.id_buyer = b.id
             JOIN replacement r ON c.id_replacement = r.id
             WHERE c.id_businessman = ?
             ORDER BY q.last_update DESC
             LIMIT 20"
        );
        $stmt->execute([$businessmanId]);
        $ratings = $stmt->fetchAll(PDO::FETCH_ASSOC);

        $reviewsStmt = $this->pdo->prepare(
            "SELECT cm.id, cm.message, cm.last_update,
                    b.name AS buyer_name, b.lastname AS buyer_lastname,
                    r.name AS replacement_name
             FROM comment cm
             JOIN catalog c ON cm.id_catalog = c.id
             JOIN buyer b ON cm.id_buyer = b.id
             JOIN replacement r ON c.id_replacement = r.id
             WHERE c.id_businessman = ?
             ORDER BY cm.last_update DESC
             LIMIT 20"
        );
        $reviewsStmt->execute([$businessmanId]);
        $comments = $reviewsStmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode([
            'status' => 'success',
            'data' => [
                'ratings' => array_map(fn($r) => [
                    'id'               => (int) $r['id'],
                    'value'            => (int) $r['value'],
                    'buyer_name'       => trim(($r['buyer_name'] ?? '') . ' ' . ($r['buyer_lastname'] ?? '')),
                    'replacement_name' => $r['replacement_name'],
                    'last_update'      => $r['last_update'],
                ], $ratings),
                'comments' => array_map(fn($c) => [
                    'id'               => (int) $c['id'],
                    'message'          => $c['message'],
                    'buyer_name'       => trim(($c['buyer_name'] ?? '') . ' ' . ($c['buyer_lastname'] ?? '')),
                    'replacement_name' => $c['replacement_name'],
                    'last_update'      => $c['last_update'],
                ], $comments),
            ],
        ]);
        exit();
    }
}
