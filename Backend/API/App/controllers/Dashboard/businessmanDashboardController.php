<?php
namespace App\Controllers;

use PDO;

class BusinessmanDashboardController {
    private PDO $pdo;

    public function __construct(PDO $pdo) {
        $this->pdo = $pdo;
    }

    public function index(): void {
        $businessmanId = (int) ($_GET['user_id'] ?? 0);

        if ($businessmanId <= 0) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'ID de comerciante requerido']);
            exit();
        }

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

        $catalogStmt = $this->pdo->prepare(
            "SELECT c.id, c.price, c.last_update,
                    r.id AS replacement_id, r.name AS replacement_name,
                    br.name AS brand_name, ft.name AS category,
                    COALESCE(AVG(q.value), 0) AS avg_rating,
                    COUNT(DISTINCT q.id) AS review_count
             FROM catalog c
             JOIN replacement r ON c.id_replacement = r.id
             LEFT JOIN brand br ON r.id_brand = br.id
             LEFT JOIN Function_tec ft ON r.id_function_tec = ft.id
             LEFT JOIN qualification q ON q.id_catalog = c.id
             WHERE c.id_businessman = ?
             GROUP BY c.id, c.price, c.last_update, r.id, r.name, br.name, ft.name
             ORDER BY c.last_update DESC"
        );
        $catalogStmt->execute([$businessmanId]);
        $catalog = $catalogStmt->fetchAll(PDO::FETCH_ASSOC);

        $totalRevenue = array_sum(array_column($catalog, 'price'));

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
}
