<?php
namespace App\Controllers;

use PDO;

class AdminDashboardController {
    private PDO $pdo;

    public function __construct(PDO $pdo) {
        $this->pdo = $pdo;
    }

    public function index(): void {
        $adminId = (int) ($_GET['user_id'] ?? 0);

        if ($adminId <= 0) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'ID de administrador requerido']);
            exit();
        }

        $adminStmt = $this->pdo->prepare(
            "SELECT a.id, b.name, b.lastname, b.email
             FROM admin a
             JOIN buyer b ON a.id_buyer = b.id
             WHERE a.id = ?"
        );
        $adminStmt->execute([$adminId]);
        $admin = $adminStmt->fetch(PDO::FETCH_ASSOC);

        if (!$admin) {
            http_response_code(404);
            echo json_encode(['status' => 'error', 'message' => 'Administrador no encontrado']);
            exit();
        }

        $stats = $this->pdo->query(
            "SELECT
                (SELECT COUNT(*) FROM buyer) AS buyers,
                (SELECT COUNT(*) FROM businessman) AS businessmen,
                (SELECT COUNT(*) FROM admin) AS admins,
                (SELECT COUNT(*) FROM replacement) AS replacements,
                (SELECT COUNT(*) FROM catalog) AS catalog_items,
                (SELECT COUNT(*) FROM comment) AS comments,
                (SELECT COUNT(*) FROM qualification) AS qualifications,
                (SELECT COUNT(*) FROM trade) AS trades,
                (SELECT COUNT(*) FROM vehicle) AS vehicles"
        )->fetch(PDO::FETCH_ASSOC);

        $recentBuyers = $this->pdo->query(
            "SELECT id, name, lastname, email FROM buyer ORDER BY id DESC LIMIT 8"
        )->fetchAll(PDO::FETCH_ASSOC);

        $recentTrades = $this->pdo->query(
            "SELECT id, name, address, id_fiscal FROM trade ORDER BY id DESC LIMIT 6"
        )->fetchAll(PDO::FETCH_ASSOC);

        $topRated = $this->pdo->query(
            "SELECT r.id, r.name, b.name AS brand,
                    COALESCE(AVG(q.value), 0) AS avg_rating,
                    COUNT(DISTINCT q.id) AS review_count
             FROM replacement r
             LEFT JOIN brand b ON r.id_brand = b.id
             LEFT JOIN catalog c ON c.id_replacement = r.id
             LEFT JOIN qualification q ON q.id_catalog = c.id
             GROUP BY r.id, r.name, b.name
             ORDER BY avg_rating DESC
             LIMIT 5"
        )->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode([
            'status' => 'success',
            'data'   => [
                'profile' => [
                    'id'    => (int) $admin['id'],
                    'name'  => trim($admin['name'] . ' ' . $admin['lastname']),
                    'email' => $admin['email'],
                ],
                'stats' => [
                    'buyers'         => (int) $stats['buyers'],
                    'businessmen'    => (int) $stats['businessmen'],
                    'admins'         => (int) $stats['admins'],
                    'replacements'   => (int) $stats['replacements'],
                    'catalog_items'  => (int) $stats['catalog_items'],
                    'comments'       => (int) $stats['comments'],
                    'qualifications' => (int) $stats['qualifications'],
                    'trades'         => (int) $stats['trades'],
                    'vehicles'       => (int) $stats['vehicles'],
                ],
                'recent_buyers' => array_map(fn($b) => [
                    'id'    => (int) $b['id'],
                    'name'  => trim($b['name'] . ' ' . $b['lastname']),
                    'email' => $b['email'],
                ], $recentBuyers),
                'recent_trades' => array_map(fn($t) => [
                    'id'        => (int) $t['id'],
                    'name'      => $t['name'],
                    'address'   => $t['address'],
                    'id_fiscal' => $t['id_fiscal'],
                ], $recentTrades),
                'top_rated' => array_map(fn($r) => [
                    'id'      => (int) $r['id'],
                    'name'    => $r['name'],
                    'brand'   => $r['brand'],
                    'rating'  => round((float) $r['avg_rating'], 1),
                    'reviews' => (int) $r['review_count'],
                ], $topRated),
            ],
        ]);
        exit();
    }
}
