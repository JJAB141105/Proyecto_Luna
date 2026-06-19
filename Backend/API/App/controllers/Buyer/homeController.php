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
                'id'          => (int) $item['id'],
                'name'        => $name,
                'description' => $item['description'] ?? 'Sin descripción',
                'brand'       => $item['brand'] ?? 'Genérico',
                'category'    => $item['category'] ?? null,
                'price'       => round((float) $item['price'], 2),
                'image_url'   => 'https://lh3.googleusercontent.com/aida-public/AB6AXuAixiEZ5ATC77GzGFvoUfXBaFuUt2S-IY9qeVUS1YrEQAlpQ5OvXAjsycXRphBfOqva0BuSS_SIXuHqUUzj58DJpJprt7ZcsDHjwXPUXk9W8mLlkwvXochxk5WEy5AEjMA7ohBTZV-qVla6dKjcVKaCP4S3JrtuIFLvOEj1_gaWGzXLhN_OX17UFNqqVW4LAhgQ7hjHomW3LmwoAWTM136tX-pRYS-KYBgKRERRibmJWIZlA-kP0oJDEUNP9k2likz8L771UoSTHAM',
                'rating'      => round((float) $item['avg_rating'], 1),
                'reviews'     => (int) $item['review_count'],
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
