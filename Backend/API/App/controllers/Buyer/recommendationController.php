<?php
namespace App\Controllers;

use App\Models\Replacement;
use App\Helpers\Auth;
use PDO;

require_once __DIR__ . '/../../models/replacement.php';

class RecommendationController {
    private PDO $pdo;

    public function __construct(PDO $pdo) {
        $this->pdo = $pdo;
    }

    public function recommend(): void {
        $session = Auth::verifyToken(Auth::getTokenFromRequest());
        $buyerId = null;

        if ($session && $session['user_type'] === 'buyer') {
            $buyerId = (int) $session['user_id'];
        }

        if ($buyerId) {
            $data = $this->getPersonalized($buyerId);
        } else {
            $data = $this->getTopRated();
        }

        $featuredCategories = $this->getFeaturedCategories();

        echo json_encode([
            'status' => 'success',
            'data'   => [
                'recommendations' => $data,
                'categories'      => $featuredCategories,
            ],
        ]);
        exit();
    }

    public function related(): void {
        $id = isset($_GET['id']) ? (int) $_GET['id'] : 0;
        if (!$id) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'ID de repuesto requerido']);
            exit();
        }

        $data = $this->getRelatedProducts($id);

        echo json_encode([
            'status' => 'success',
            'data'   => $data,
        ]);
        exit();
    }

    private function getPersonalized(int $buyerId): array {
        $modelIds = $this->getBuyerVehicleModels($buyerId);
        $preferredCategories = $this->getPreferredCategories($buyerId);

        $results = [];

        if (!empty($modelIds)) {
            $results = $this->getRecommendationsByModels($modelIds, $buyerId, 10);
        }

        if (!empty($preferredCategories) && count($results) < 10) {
            $existingIds = array_column($results, 'id');
            $catResults = $this->getRecommendationsByCategories($preferredCategories, $buyerId, $existingIds, 10 - count($results));
            $results = array_merge($results, $catResults);
        }

        if (count($results) < 10) {
            $existingIds = array_column($results, 'id');
            $topFillers = $this->getTopRated(10 - count($results), $existingIds);
            $results = array_merge($results, $topFillers);
        }

        return $results;
    }

    private function getTopRated(int $limit = 12, array $excludeIds = []): array {
        $model = new Replacement($this->pdo);
        $top = $model->getTopReplacements(50);

        $excludeIds = array_map('intval', $excludeIds);
        $filtered = array_filter($top, function ($item) use ($excludeIds) {
            return !in_array((int) $item['id'], $excludeIds, true);
        });

        $filtered = array_slice($filtered, 0, $limit);

        return $this->formatProducts($filtered);
    }

    private function getFeaturedCategories(): array {
        $model = new Replacement($this->pdo);
        return $model->getCategoriesWithCount();
    }

    private function getBuyerVehicleModels(int $buyerId): array {
        $stmt = $this->pdo->prepare(
            "SELECT DISTINCT id_model FROM vehicle WHERE id_buyer = ?"
        );
        $stmt->execute([$buyerId]);
        return $stmt->fetchAll(PDO::FETCH_COLUMN);
    }

    private function getPreferredCategories(int $buyerId): array {
        $stmt = $this->pdo->prepare(
            "SELECT r.id_function_tec
             FROM qualification q
             JOIN catalog ca ON q.id_catalog = ca.id
             JOIN replacement r ON ca.id_replacement = r.id
             WHERE q.id_buyer = ? AND r.id_function_tec IS NOT NULL
             GROUP BY r.id_function_tec
             HAVING AVG(q.value) >= 4
             ORDER BY AVG(q.value) DESC"
        );
        $stmt->execute([$buyerId]);
        return $stmt->fetchAll(PDO::FETCH_COLUMN);
    }

    private function getRecommendationsByModels(array $modelIds, int $buyerId, int $limit): array {
        $placeholders = implode(',', array_fill(0, count($modelIds), '?'));
        $sql = "SELECT
                c.id,
                r.id AS replacement_id,
                r.name,
                r.description,
                c.image_url,
                c.price,
                b.name AS brand,
                ft.name AS category,
                t.name AS trade_name,
                COALESCE(AVG(q.value), 0) AS avg_rating,
                COUNT(DISTINCT q.id) AS review_count
            FROM catalog c
            INNER JOIN replacement r ON c.id_replacement = r.id
            INNER JOIN compatibility comp ON r.id = comp.id_replacement
            INNER JOIN businessman bm ON c.id_businessman = bm.id
            INNER JOIN trade t ON bm.id_trade = t.id
            LEFT JOIN brand b ON r.id_brand = b.id
            LEFT JOIN Function_tec ft ON r.id_function_tec = ft.id
            LEFT JOIN qualification q ON c.id = q.id_catalog
            WHERE comp.id_model IN ({$placeholders}) AND c.stock > 0
            GROUP BY c.id, r.id, r.name, r.description, c.image_url, c.price, b.name, ft.name, t.name
            ORDER BY avg_rating DESC, c.price ASC
            LIMIT " . (int) $limit;

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute($modelIds);
        $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

        return $this->formatProducts($rows);
    }

    private function getRecommendationsByCategories(array $categoryIds, int $buyerId, array $excludeIds, int $limit): array {
        if (empty($categoryIds) || $limit <= 0) return [];

        $placeholders = implode(',', array_fill(0, count($categoryIds), '?'));
        $excludePlaceholders = !empty($excludeIds)
            ? 'AND c.id NOT IN (' . implode(',', array_fill(0, count($excludeIds), '?')) . ')'
            : '';

        $params = $categoryIds;
        if (!empty($excludeIds)) {
            $params = array_merge($params, array_map('intval', $excludeIds));
        }

        $sql = "SELECT
                c.id,
                r.id AS replacement_id,
                r.name,
                r.description,
                c.image_url,
                c.price,
                b.name AS brand,
                ft.name AS category,
                t.name AS trade_name,
                COALESCE(AVG(q.value), 0) AS avg_rating,
                COUNT(DISTINCT q.id) AS review_count
            FROM catalog c
            INNER JOIN replacement r ON c.id_replacement = r.id
            INNER JOIN businessman bm ON c.id_businessman = bm.id
            INNER JOIN trade t ON bm.id_trade = t.id
            LEFT JOIN brand b ON r.id_brand = b.id
            LEFT JOIN Function_tec ft ON r.id_function_tec = ft.id
            LEFT JOIN qualification q ON c.id = q.id_catalog
            WHERE r.id_function_tec IN ({$placeholders}) AND c.stock > 0 {$excludePlaceholders}
            GROUP BY c.id, r.id, r.name, r.description, c.image_url, c.price, b.name, ft.name, t.name
            ORDER BY avg_rating DESC, c.price ASC
            LIMIT " . (int) $limit;

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute($params);
        $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

        return $this->formatProducts($rows);
    }

    private function getRelatedProducts(int $catalogId): array {
        $detail = (new Replacement($this->pdo))->getReplacementDetail($catalogId);
        if (!$detail) return [];

        $replacementId = (int) $detail['replacement_id'];
        $categoryId = $detail['category_id'] ?? null;
        $brandId = $detail['brand_id'] ?? null;

        $conditions = ['c.id != ?', 'c.stock > 0'];
        $params = [$catalogId];

        $subConditions = [];
        if ($categoryId) {
            $subConditions[] = 'r.id_function_tec = ?';
            $params[] = (int) $categoryId;
        }
        if ($brandId) {
            $subConditions[] = 'r.id_brand = ?';
            $params[] = (int) $brandId;
        }

        if (empty($subConditions)) return [];

        $conditions[] = '(' . implode(' OR ', $subConditions) . ')';

        $where = 'WHERE ' . implode(' AND ', $conditions);

        $sql = "SELECT
                c.id,
                r.id AS replacement_id,
                r.name,
                r.description,
                c.image_url,
                c.price,
                b.name AS brand,
                ft.name AS category,
                t.name AS trade_name,
                COALESCE(AVG(q.value), 0) AS avg_rating,
                COUNT(DISTINCT q.id) AS review_count
            FROM catalog c
            INNER JOIN replacement r ON c.id_replacement = r.id
            INNER JOIN businessman bm ON c.id_businessman = bm.id
            INNER JOIN trade t ON bm.id_trade = t.id
            LEFT JOIN brand b ON r.id_brand = b.id
            LEFT JOIN Function_tec ft ON r.id_function_tec = ft.id
            LEFT JOIN qualification q ON c.id = q.id_catalog
            {$where}
            GROUP BY c.id, r.id, r.name, r.description, c.image_url, c.price, b.name, ft.name, t.name
            ORDER BY
                CASE
                    WHEN r.id_function_tec = ? AND r.id_brand = ? THEN 0
                    WHEN r.id_function_tec = ? THEN 1
                    WHEN r.id_brand = ? THEN 2
                    ELSE 3
                END,
                avg_rating DESC
            LIMIT 8";

        $priorityParams = array_merge(
            $params,
            $categoryId ? [(int) $categoryId] : [],
            $brandId ? [(int) $brandId] : [],
            $categoryId ? [(int) $categoryId] : [],
            $brandId ? [(int) $brandId] : []
        );

        $stmt = $this->pdo->prepare($sql);
        $stmt->execute($priorityParams);
        $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

        return $this->formatProducts($rows);
    }

    private function formatProducts(array $products): array {
        return array_map(function ($item) {
            return [
                'id'            => (int) $item['id'],
                'replacement_id'=> (int) ($item['replacement_id'] ?? $item['id']),
                'name'          => $item['name'],
                'description'   => $item['description'] ?? 'Sin descripción',
                'brand'         => $item['brand'] ?? 'Genérico',
                'category'      => $item['category'] ?? null,
                'price'         => round((float) $item['price'], 2),
                'image_url'     => $item['image_url'] ?? null,
                'trade_name'    => $item['trade_name'] ?? null,
                'rating'        => round((float) ($item['avg_rating'] ?? 0), 1),
                'reviews'       => (int) ($item['review_count'] ?? 0),
            ];
        }, $products);
    }
}
