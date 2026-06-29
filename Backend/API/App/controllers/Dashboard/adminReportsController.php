<?php
namespace App\Controllers;

use App\Helpers\Auth;
use PDO;

class AdminReportsController {
    private PDO $pdo;

    public function __construct(PDO $pdo) {
        $this->pdo = $pdo;
    }

    public function index(): void {
        Auth::requireAdmin();
        $action = $_GET['action'] ?? 'overview';

        switch ($action) {
            case 'users':
                $this->usersReport();
                break;
            case 'trades':
                $this->tradesReport();
                break;
            case 'replacements':
                $this->replacementsReport();
                break;
            case 'users_report':
                $this->usersDetailReport();
                break;
            case 'trades_report':
                $this->tradesDetailReport();
                break;
            case 'replacements_by_trade':
                $this->replacementsByTradeReport();
                break;
            case 'popular_report':
                $this->popularGlobalReport();
                break;
            default:
                $this->overview();
                break;
        }
    }

    private function overview(): void {
        $totalBuyers = $this->pdo->query("SELECT COUNT(*) FROM buyer")->fetchColumn();
        $totalBusinessmen = $this->pdo->query("SELECT COUNT(*) FROM businessman")->fetchColumn();
        $totalTrades = $this->pdo->query("SELECT COUNT(*) FROM trade")->fetchColumn();
        $totalReplacements = $this->pdo->query("SELECT COUNT(*) FROM replacement")->fetchColumn();
        $totalCatalog = $this->pdo->query("SELECT COUNT(*) FROM catalog")->fetchColumn();
        $totalComments = $this->pdo->query("SELECT COUNT(*) FROM comment")->fetchColumn();

        echo json_encode([
            'status' => 'success',
            'data' => [
                'buyers' => (int) $totalBuyers,
                'businessmen' => (int) $totalBusinessmen,
                'trades' => (int) $totalTrades,
                'replacements' => (int) $totalReplacements,
                'catalog_items' => (int) $totalCatalog,
                'comments' => (int) $totalComments,
            ],
        ]);
        exit();
    }

    private function usersReport(): void {
        $stmt = $this->pdo->query("
            SELECT DATE_FORMAT(b.created_at, '%Y-%m') as month,
                   COUNT(*) as total
            FROM buyer b
            WHERE b.created_at IS NOT NULL
            GROUP BY month
            ORDER BY month DESC
            LIMIT 12
        ");
        $byMonth = $stmt->fetchAll(PDO::FETCH_ASSOC);

        $roleCounts = [
            'buyers' => (int) $this->pdo->query("SELECT COUNT(*) FROM buyer")->fetchColumn(),
            'businessmen' => (int) $this->pdo->query("SELECT COUNT(*) FROM businessman")->fetchColumn(),
        ];

        echo json_encode([
            'status' => 'success',
            'data' => [
                'by_month' => $byMonth,
                'roles' => $roleCounts,
            ],
        ]);
        exit();
    }

    private function tradesReport(): void {
        $stmt = $this->pdo->query("
            SELECT t.name, t.address,
                   COUNT(bm.id) as sellers
            FROM trade t
            LEFT JOIN businessman bm ON bm.id_trade = t.id
            GROUP BY t.id, t.name, t.address
            ORDER BY sellers DESC
            LIMIT 20
        ");
        $trades = $stmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode([
            'status' => 'success',
            'data' => $trades,
        ]);
        exit();
    }

    private function replacementsReport(): void {
        $stmt = $this->pdo->query("
            SELECT r.name, b.name as brand,
                   COUNT(c.id) as listings,
                   COALESCE(AVG(q.value), 0) as avg_rating
            FROM replacement r
            LEFT JOIN brand b ON b.id = r.id_brand
            LEFT JOIN catalog c ON c.id_replacement = r.id
            LEFT JOIN qualification q ON q.id_catalog = c.id
            GROUP BY r.id, r.name, b.name
            ORDER BY listings DESC
            LIMIT 20
        ");
        $items = $stmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode([
            'status' => 'success',
            'data' => $items,
        ]);
        exit();
    }

    private function usersDetailReport(): void {
        $stmt = $this->pdo->query("
            SELECT b.id, b.name, b.lastname, b.email, b.phone, b.created_at,
                   CASE
                       WHEN a.id IS NOT NULL THEN 'admin'
                       WHEN bm.id IS NOT NULL THEN 'businessman'
                       ELSE 'buyer'
                   END as role,
                   t.name as trade_name
            FROM buyer b
            LEFT JOIN businessman bm ON bm.id_buyer = b.id
            LEFT JOIN admin a ON a.id_buyer = b.id
            LEFT JOIN trade t ON t.id = bm.id_trade
            ORDER BY b.created_at DESC
        ");
        $users = $stmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode(['status' => 'success', 'data' => $users]);
        exit();
    }

    private function tradesDetailReport(): void {
        $stmt = $this->pdo->query("
            SELECT t.id, t.name, t.address, t.id_fiscal,
                   COUNT(DISTINCT bm.id) as sellers,
                   COUNT(DISTINCT c.id) as catalog_items
            FROM trade t
            LEFT JOIN businessman bm ON bm.id_trade = t.id
            LEFT JOIN catalog c ON c.id_businessman = bm.id
            GROUP BY t.id, t.name, t.address, t.id_fiscal
            ORDER BY t.name ASC
        ");
        $trades = $stmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode(['status' => 'success', 'data' => $trades]);
        exit();
    }

    private function replacementsByTradeReport(): void {
        $stmt = $this->pdo->query("
            SELECT t.name as trade_name,
                   bu.name as seller_name,
                   r.name as replacement_name,
                   b.name as brand,
                   ft.name as category,
                   c.price,
                   c.last_update
            FROM trade t
            JOIN businessman bm ON bm.id_trade = t.id
            JOIN buyer bu ON bu.id = bm.id_buyer
            JOIN catalog c ON c.id_businessman = bm.id
            JOIN replacement r ON r.id = c.id_replacement
            LEFT JOIN brand b ON b.id = r.id_brand
            LEFT JOIN Function_tec ft ON ft.id = r.id_function_tec
            ORDER BY t.name, r.name
        ");
        $items = $stmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode(['status' => 'success', 'data' => $items]);
        exit();
    }

    private function popularGlobalReport(): void {
        $stmt = $this->pdo->query("
            SELECT r.id, r.name, b.name as brand,
                   COUNT(DISTINCT c.id) as listings,
                   COUNT(DISTINCT q.id) as total_reviews,
                   COALESCE(AVG(q.value), 0) as avg_rating
            FROM replacement r
            LEFT JOIN brand b ON b.id = r.id_brand
            LEFT JOIN catalog c ON c.id_replacement = r.id
            LEFT JOIN qualification q ON q.id_catalog = c.id
            GROUP BY r.id, r.name, b.name
            HAVING listings > 0
            ORDER BY total_reviews DESC, avg_rating DESC
            LIMIT 50
        ");
        $items = $stmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode(['status' => 'success', 'data' => $items]);
        exit();
    }
}
