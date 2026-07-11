<?php
namespace App\Controllers;

use App\Models\Replacement;
use PDO;

require_once __DIR__ . '/../../models/replacement.php';

class DetailController {
    private PDO $pdo;

    public function __construct(PDO $pdo) {
        $this->pdo = $pdo;
    }

    public function detail(int $catalogId): void {
        $replacementModel = new Replacement($this->pdo);

        $product = $replacementModel->getReplacementDetail($catalogId);

        if (!$product) {
            http_response_code(404);
            echo json_encode([
                'status'  => 'error',
                'message' => 'Repuesto no encontrado',
            ]);
            exit();
        }

        $replacementId = (int) $product['replacement_id'];

        $comments = $replacementModel->getCommentsByReplacement($replacementId);
        $compatibility = $replacementModel->getCompatibilityByReplacement($replacementId);

        $userRating = null;
        $session = \App\Helpers\Auth::verifyToken(\App\Helpers\Auth::getTokenFromRequest());
        if ($session && $session['user_type'] === 'buyer') {
            $stmtUserRating = $this->pdo->prepare(
                "SELECT q.value FROM qualification q
                 JOIN catalog c ON q.id_catalog = c.id
                 WHERE q.id_buyer = ? AND c.id_replacement = ?"
            );
            $stmtUserRating->execute([(int) $session['user_id'], $replacementId]);
            $row = $stmtUserRating->fetch(PDO::FETCH_ASSOC);
            if ($row) {
                $userRating = (int) $row['value'];
            }
        }

        $offersStmt = $this->pdo->prepare(
            "SELECT c.id, c.price, c.last_update, c.image_url, c.stock,
                    t.name AS trade_name, t.address AS trade_address,
                    t.phone AS trade_phone, t.description AS trade_description,
                    t.latitude AS trade_latitude, t.longitude AS trade_longitude
             FROM catalog c
             INNER JOIN businessman bm ON c.id_businessman = bm.id
             INNER JOIN trade t ON bm.id_trade = t.id
             WHERE c.id_replacement = ? AND c.stock > 0
             ORDER BY c.price ASC"
        );
        $offersStmt->execute([$replacementId]);
        $offers = $offersStmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode([
            'status' => 'success',
            'data'   => [
                'product' => [
                    'id'              => (int) $product['id'],
                    'replacement_id'  => $replacementId,
                    'name'            => $product['name'],
                    'description'     => $product['description'] ?? '',
                    'brand_id'        => $product['brand_id'] ? (int) $product['brand_id'] : null,
                    'brand'           => $product['brand'] ?? 'Genérico',
                    'category_id'     => $product['category_id'] ? (int) $product['category_id'] : null,
                    'category'        => $product['category'] ?? null,
                    'criticality'     => $product['criticality'] ?? null,
                    'price'           => round((float) $product['price'], 2),
                    'rating'          => round((float) $product['avg_rating'], 1),
                    'reviews'         => (int) $product['review_count'],
                    'user_rating'     => $userRating,
                    'image_url'       => $product['image_url'] ?? null,
                    'trade_name'      => $product['trade_name'] ?? null,
                    'trade_address'   => $product['trade_address'] ?? null,
                    'trade_phone'     => $product['trade_phone'] ?? null,
                    'trade_latitude'  => $product['trade_latitude'] !== null ? (float) $product['trade_latitude'] : null,
                    'trade_longitude' => $product['trade_longitude'] !== null ? (float) $product['trade_longitude'] : null,
                    'stock'           => (int) ($product['stock'] ?? 1),
                ],
                'comments' => array_map(function ($c) {
                    return [
                        'id'          => (int) $c['id'],
                        'id_buyer'    => (int) $c['id_buyer'],
                        'message'     => $c['message'],
                        'buyer_name'  => trim(($c['buyer_name'] ?? '') . ' ' . ($c['buyer_lastname'] ?? '')),
                        'created_at'  => $c['created_at'],
                        'last_update' => $c['last_update'],
                    ];
                }, $comments),
                'compatibility' => array_map(function ($c) {
                    return [
                        'model_name' => $c['model_name'],
                        'brand_name' => $c['brand_name'],
                        'start_year' => (int) $c['start_year'],
                        'end_year'   => (int) $c['end_year'],
                    ];
                }, $compatibility),
                'offers' => array_map(function ($o) {
                    return [
                        'id'              => (int) $o['id'],
                        'price'           => round((float) $o['price'], 2),
                        'image_url'       => $o['image_url'] ?? null,
                        'trade_name'      => $o['trade_name'] ?? 'Comercio sin nombre',
                        'trade_address'   => $o['trade_address'],
                        'trade_phone'     => $o['trade_phone'] ?? null,
                        'trade_latitude'  => $o['trade_latitude'] !== null ? (float) $o['trade_latitude'] : null,
                        'trade_longitude' => $o['trade_longitude'] !== null ? (float) $o['trade_longitude'] : null,
                        'stock'           => (int) ($o['stock'] ?? 1),
                        'last_update'     => $o['last_update'],
                    ];
                }, $offers),
            ],
        ]);
        exit();
    }
}
