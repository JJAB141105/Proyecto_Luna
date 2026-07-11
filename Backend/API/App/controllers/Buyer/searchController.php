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
        try {
            $page  = max(1, (int) ($_GET['page'] ?? 1));
            $limit = max(1, min(100, (int) ($_GET['limit'] ?? 12)));

            $filters = [
                'query'     => trim($_GET['search'] ?? $_GET['query'] ?? ''),
                'category'  => $_GET['category'] ?? null,
                'brand'     => $_GET['brand'] ?? null,
                'min_price' => $_GET['min_price'] ?? null,
                'max_price' => $_GET['max_price'] ?? null,
                'min_rating'=> $_GET['min_rating'] ?? null,
                'sort'      => $_GET['sort'] ?? null,
                'page'      => $page,
                'limit'     => $limit,
            ];

            $replacementModel = new Replacement($this->pdo);
            $result = $replacementModel->searchReplacementsFiltered($filters);

            $items = [];
            if (is_array($result['data'])) {
                $items = array_map(function ($item) {
                    return [
                        'id'            => (int) ($item['id'] ?? 0),
                        'replacement_id'=> (int) ($item['replacement_id'] ?? 0),
                        'name'          => $item['name'] ?? '',
                        'brand'         => $item['brand'] ?? 'Genérico',
                        'category'      => $item['category'] ?? null,
                        'description'   => $item['description'] ?? '',
                        'price'         => round((float) ($item['price'] ?? 0), 2),
                        'rating'        => round((float) ($item['avg_rating'] ?? 0), 1),
                        'reviews'       => (int) ($item['review_count'] ?? 0),
                        'sku'           => 'REP-' . str_pad((string) ($item['replacement_id'] ?? 0), 4, '0', STR_PAD_LEFT),
                        'image_url'     => $item['image_url'] ?? null,
                        'trade_name'    => $item['trade_name'] ?? null,
                    ];
                }, $result['data']);
            }

            echo json_encode([
                'status' => 'success',
                'data'   => $items,
                'meta'   => $result['meta'] ?? ['total' => 0, 'page' => $page, 'limit' => $limit],
            ]);
        } catch (\Throwable $th) {
            http_response_code(500);
            echo json_encode([
                'status'  => 'error',
                'message' => 'Error interno al buscar repuestos',
                'meta'    => ['total' => 0, 'page' => 1, 'limit' => 12],
            ]);
        }
        exit();
    }
}
