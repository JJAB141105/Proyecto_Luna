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

    public function detail(int $id): void {
        $replacementModel = new Replacement($this->pdo);

        $product = $replacementModel->getReplacementDetail($id);

        if (!$product) {
            http_response_code(404);
            echo json_encode([
                'status'  => 'error',
                'message' => 'Repuesto no encontrado',
            ]);
            exit();
        }

        $comments = $replacementModel->getCommentsByReplacement($id);
        $compatibility = $replacementModel->getCompatibilityByReplacement($id);

        $userRating = null;
        $session = \App\Helpers\Auth::verifyToken(\App\Helpers\Auth::getTokenFromRequest());
        if ($session && $session['user_type'] === 'buyer') {
            $stmtUserRating = $this->pdo->prepare(
                "SELECT q.value FROM qualification q
                 JOIN catalog c ON q.id_catalog = c.id
                 WHERE q.id_buyer = ? AND c.id_replacement = ?"
            );
            $stmtUserRating->execute([(int) $session['user_id'], $id]);
            $row = $stmtUserRating->fetch(PDO::FETCH_ASSOC);
            if ($row) {
                $userRating = (int) $row['value'];
            }
        }

        $offersStmt = $this->pdo->prepare(
            "SELECT c.id, c.price, c.last_update, t.name AS trade_name, t.address AS trade_address
             FROM catalog c
             JOIN businessman bm ON c.id_businessman = bm.id
             LEFT JOIN trade t ON bm.id_trade = t.id
             WHERE c.id_replacement = ?
             ORDER BY c.price ASC"
        );
        $offersStmt->execute([$id]);
        $offers = $offersStmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode([
            'status' => 'success',
            'data'   => [
                'product' => [
                    'id'           => (int) $product['id'],
                    'name'         => $product['name'],
                    'description'  => $product['description'] ?? '',
                    'brand_id'     => $product['brand_id'] ? (int) $product['brand_id'] : null,
                    'brand'        => $product['brand'] ?? 'Genérico',
                    'category_id'  => $product['category_id'] ? (int) $product['category_id'] : null,
                    'category'     => $product['category'] ?? null,
                    'criticality'  => $product['criticality'] ?? null,
                    'price'        => round((float) $product['price'], 2),
                    'rating'       => round((float) $product['avg_rating'], 1),
                    'reviews'      => (int) $product['review_count'],
                    'user_rating'  => $userRating,
                    'image_url'    => 'https://lh3.googleusercontent.com/aida-public/AB6AXuAixiEZ5ATC77GzGFvoUfXBaFuUt2S-IY9qeVUS1YrEQAlpQ5OvXAjsycXRphBfOqva0BuSS_SIXuHqUUzj58DJpJprt7ZcsDHjwXPUXk9W8mLlkwvXochxk5WEy5AEjMA7ohBTZV-qVla6dKjcVKaCP4S3JrtuIFLvOEj1_gaWGzXLhN_OX17UFNqqVW4LAhgQ7hjHomW3LmwoAWTM136tX-pRYS-KYBgKRERRibmJWIZlA-kP0oJDEUNP9k2likz8L771UoSTHAM',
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
                        'id'             => (int) $o['id'],
                        'price'          => round((float) $o['price'], 2),
                        'trade_name'     => $o['trade_name'] ?? 'Comercio sin nombre',
                        'trade_address'  => $o['trade_address'],
                        'last_update'    => $o['last_update'],
                    ];
                }, $offers),
            ],
        ]);
        exit();
    }
}
