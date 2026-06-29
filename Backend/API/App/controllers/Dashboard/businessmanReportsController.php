<?php
namespace App\Controllers;

use App\Helpers\Auth;
use PDO;

class BusinessmanReportsController {
    private PDO $pdo;

    public function __construct(PDO $pdo) {
        $this->pdo = $pdo;
    }

    public function handle(): void {
        $session = Auth::requireAuth();
        $userId  = (int) $session['user_id'];

        $method = $_SERVER['REQUEST_METHOD'];
        $action = $_GET['action'] ?? '';

        switch (true) {
            case $method === 'GET' && $action === 'top_rated':
                $this->topRated($userId);
                break;
            case $method === 'GET' && $action === 'recent_activity':
                $this->recentActivity($userId);
                break;
            case $method === 'GET' && $action === 'catalog_stats':
                $this->catalogStats($userId);
                break;
            case $method === 'GET' && $action === 'inventory_report':
                $this->inventoryReport($userId);
                break;
            case $method === 'GET' && $action === 'popular_report':
                $this->popularReport($userId);
                break;
            default:
                $this->overview($userId);
                break;
        }
    }

    private function overview(int $userId): void {
        $businessmanId = $userId;
        if ($businessmanId <= 0) {
            echo json_encode(['status' => 'error', 'message' => 'Vendedor no encontrado']);
            exit();
        }

        $stmt = $this->pdo->prepare("
            SELECT COUNT(*) as total
            FROM catalog WHERE id_businessman = ?
        ");
        $stmt->execute([$businessmanId]);
        $totalCatalog = (int) $stmt->fetchColumn();

        $stmt = $this->pdo->prepare("
            SELECT COALESCE(AVG(q.value), 0) as avg_rating,
                   COUNT(q.id) as total_ratings,
                   COUNT(cmt.id) as total_comments
            FROM catalog c
            LEFT JOIN qualification q ON q.id_catalog = c.id
            LEFT JOIN comment cmt ON cmt.id_catalog = c.id
            WHERE c.id_businessman = ?
        ");
        $stmt->execute([$businessmanId]);
        $stats = $stmt->fetch(PDO::FETCH_ASSOC);

        echo json_encode([
            'status' => 'success',
            'data' => [
                'catalog_items' => $totalCatalog,
                'avg_rating' => round((float) ($stats['avg_rating'] ?? 0), 1),
                'total_ratings' => (int) ($stats['total_ratings'] ?? 0),
                'total_comments' => (int) ($stats['total_comments'] ?? 0),
            ],
        ]);
        exit();
    }

    private function topRated(int $userId): void {
        $businessmanId = $userId;
        if ($businessmanId <= 0) {
            echo json_encode(['status' => 'error', 'message' => 'Vendedor no encontrado']);
            exit();
        }

        $stmt = $this->pdo->prepare("
            SELECT r.name, r.id, b.name as brand,
                   COALESCE(AVG(q.value), 0) as rating,
                   COUNT(DISTINCT q.id) as reviews
            FROM catalog c
            JOIN replacement r ON r.id = c.id_replacement
            LEFT JOIN brand b ON b.id = r.id_brand
            LEFT JOIN qualification q ON q.id_catalog = c.id
            WHERE c.id_businessman = ?
            GROUP BY r.id, r.name, b.name
            HAVING reviews > 0
            ORDER BY rating DESC, reviews DESC
            LIMIT 10
        ");
        $stmt->execute([$businessmanId]);
        $items = $stmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode(['status' => 'success', 'data' => $items]);
        exit();
    }

    private function recentActivity(int $userId): void {
        $businessmanId = $userId;
        if ($businessmanId <= 0) {
            echo json_encode(['status' => 'error', 'message' => 'Vendedor no encontrado']);
            exit();
        }

        $stmt = $this->pdo->prepare("
            SELECT cmt.message, cmt.last_update,
                   r.name as replacement_name,
                   b.name as buyer_name
            FROM comment cmt
            JOIN catalog c ON c.id = cmt.id_catalog
            JOIN replacement r ON r.id = c.id_replacement
            JOIN buyer b ON b.id = cmt.id_buyer
            WHERE c.id_businessman = ?
            ORDER BY cmt.last_update DESC
            LIMIT 10
        ");
        $stmt->execute([$businessmanId]);
        $comments = $stmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode(['status' => 'success', 'data' => $comments]);
        exit();
    }

    private function catalogStats(int $userId): void {
        $businessmanId = $userId;
        if ($businessmanId <= 0) {
            echo json_encode(['status' => 'error', 'message' => 'Vendedor no encontrado']);
            exit();
        }

        $stmt = $this->pdo->prepare("
            SELECT ft.name as category, COUNT(r.id) as total
            FROM catalog c
            JOIN replacement r ON r.id = c.id_replacement
            JOIN Function_tec ft ON ft.id = r.id_function_tec
            WHERE c.id_businessman = ?
            GROUP BY ft.name
            ORDER BY total DESC
        ");
        $stmt->execute([$businessmanId]);
        $categories = $stmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode(['status' => 'success', 'data' => $categories]);
        exit();
    }

    private function inventoryReport(int $userId): void {
        $businessmanId = $userId;
        if ($businessmanId <= 0) {
            echo json_encode(['status' => 'error', 'message' => 'Vendedor no encontrado']);
            exit();
        }

        $stmt = $this->pdo->prepare("
            SELECT c.id, c.price, c.last_update,
                   r.name as replacement_name,
                   b.name as brand,
                   ft.name as category,
                   COALESCE(AVG(q.value), 0) as rating,
                   COUNT(DISTINCT q.id) as reviews
            FROM catalog c
            JOIN replacement r ON c.id_replacement = r.id
            LEFT JOIN brand b ON r.id_brand = b.id
            LEFT JOIN Function_tec ft ON r.id_function_tec = ft.id
            LEFT JOIN qualification q ON q.id_catalog = c.id
            WHERE c.id_businessman = ?
            GROUP BY c.id, c.price, c.last_update, r.name, b.name, ft.name
            ORDER BY r.name ASC
        ");
        $stmt->execute([$businessmanId]);
        $items = $stmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode(['status' => 'success', 'data' => $items]);
        exit();
    }

    private function popularReport(int $userId): void {
        $businessmanId = $userId;
        if ($businessmanId <= 0) {
            echo json_encode(['status' => 'error', 'message' => 'Vendedor no encontrado']);
            exit();
        }

        $stmt = $this->pdo->prepare("
            SELECT r.name, r.id, b.name as brand,
                   ft.name as category,
                   c.price,
                   COALESCE(AVG(q.value), 0) as rating,
                   COUNT(DISTINCT q.id) as reviews
            FROM catalog c
            JOIN replacement r ON r.id = c.id_replacement
            LEFT JOIN brand b ON b.id = r.id_brand
            LEFT JOIN Function_tec ft ON r.id_function_tec = ft.id
            LEFT JOIN qualification q ON q.id_catalog = c.id
            WHERE c.id_businessman = ?
            GROUP BY r.id, r.name, b.name, ft.name, c.price
            HAVING reviews > 0
            ORDER BY reviews DESC, rating DESC
            LIMIT 50
        ");
        $stmt->execute([$businessmanId]);
        $items = $stmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode(['status' => 'success', 'data' => $items]);
        exit();
    }
}
