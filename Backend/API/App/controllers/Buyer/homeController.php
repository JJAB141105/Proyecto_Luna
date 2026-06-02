<?php
namespace App\Controllers;

use App\Models\Replacement;
use PDO;

require_once __DIR__ . '/../../models/replacement.php';

class HomeController {
    private PDO $pdo;

    public function __construct(PDO $pdo) {
        $this->pdo = $pdo;
    }

    public function home(): void {
        $replacementModel = new Replacement($this->pdo);
        $results = $replacementModel->getTopReplacements(4);

        $items = array_map(function ($item) {
            return [
                'id' => (int) $item['id'],
                'title' => $item['name'],
                'brand' => $item['brand'] ?? 'Genérico',
                'price' => '$' . number_format(isset($item['price']) ? (float)$item['price'] : 0.0, 2),
                'oldPrice' => null,
                'img' => 'https://via.placeholder.com/320x240?text=' . urlencode($item['name']),
                'rating' => $item['avg_rating'] ?? 4.0,
                'reviews' => 0,
                'badge' => null,
                'badgeStyle' => '',
            ];
        }, $results);

        echo json_encode(['status' => 'success', 'data' => $items]);
        exit();
    }

    public function search(): void {
        $query = trim($_GET['query'] ?? '');

        if ($query === '') {
            echo json_encode([]);
            exit();
        }

        $replacementModel = new Replacement($this->pdo);
        $results = $replacementModel->searchReplacements($query);

        $items = array_map(function ($item) {
            return [
                'id' => (int) $item['id'],
                'name' => $item['name'],
                'brand' => $item['brand'] ?? 'Marca desconocida',
                'description' => $item['description'],
                'price' => isset($item['price']) ? (float) $item['price'] : 0.0,
                'image_url' => 'https://via.placeholder.com/320x240?text=' . urlencode($item['name']),
                'rating' => $item['avg_rating'] ?? 4.0,
                'reviews' => 0,
                'sku' => 'REP-' . str_pad((string) $item['id'], 4, '0', STR_PAD_LEFT),
                'fitsYourVehicle' => false,
            ];
        }, $results);

        echo json_encode($items);
        exit();
    }
}