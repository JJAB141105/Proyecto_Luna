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

        $topProducts = $replacementModel->getTopReplacements(4);

        $products = array_map(function ($item) {
            $name = $item['name'];
            return [
                'id'            => (int) $item['id'],
                'replacement_id'=> (int) ($item['replacement_id'] ?? $item['id']),
                'name'          => $name,
                'description'   => $item['description'] ?? 'Sin descripción',
                'brand'         => $item['brand'] ?? 'Genérico',
                'category'      => $item['category'] ?? null,
                'price'         => round((float) $item['price'], 2),
                'image_url'     => $item['image_url'] ?? null,
                'trade_name'    => $item['trade_name'] ?? null,
                'rating'        => round((float) $item['avg_rating'], 1),
                'reviews'       => (int) $item['review_count'],
            ];
        }, $topProducts);

        $categories = $replacementModel->getCategoriesWithCount();

        echo json_encode([
            'status' => 'success',
            'data'   => [
                'products'   => $products,
                'categories' => $categories,
            ],
        ]);
        exit();
    }
}
