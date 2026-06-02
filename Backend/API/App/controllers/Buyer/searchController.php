<?php 
namespace App\Controllers;

use App\Models\Replacement;
use PDO;

require_once __DIR__ . '/../../models/replacement.php';

class SearchController {
    private PDO $pdo;

    public function __construct(PDO $pdo) {
        $this->pdo = $pdo;
    }

    public function search(): void {
        $search = trim($_GET['search'] ?? $_GET['query'] ?? '');
        $replacementModel = new Replacement($this->pdo);

        // Si esta vacio mostramos los mas populares, sino hacemos la busqueda
        if ($search === '') {
            $results = $replacementModel->getTopReplacements(12); 
        } else {
            $results = $replacementModel->searchReplacements($search);
        }

        $items = array_map(function ($item) {
            $name = $item['name'];
            return [
                'id' => (int) $item['id'],
                'name' => $name,
                'title' => $name,
                'brand' => $item['brand'] ?? 'Genérico',
                'price' => '$' . number_format(isset($item['price']) ? (float)$item['price'] : 0.0, 2),
                'oldPrice' => null,
                'image_url' => 'https://via.placeholder.com/320x240?text=' . urlencode($name),
                'img' => 'https://via.placeholder.com/320x240?text=' . urlencode($name),
                'rating' => 4.0,
                'reviews' => 0,
                'badge' => null,
                'badgeStyle' => '',
            ];
        }, $results);

        echo json_encode($items);
        exit();
    }
}
