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
}
