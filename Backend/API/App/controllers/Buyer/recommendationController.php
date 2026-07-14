<?php
namespace App\Controllers;

use App\Models\Replacement;
use App\Helpers\Auth;
use PDO;

require_once __DIR__ . '/../../models/replacement.php';

class RecommendationController {
    private PDO $pdo;

    private const MIN_VOTES_THRESHOLD = 3;

    private const BOOST_VEHICLE_COMPATIBLE = 1.5;
    private const BOOST_PREFERRED_CATEGORY = 1.0;
    private const BOOST_LEVENSHTEIN_MATCH  = 0.5;
    private const BOOST_SEARCH_TERM_MATCH  = 0.3;

    private const TOP_N_RESULTS = 20;

    public function __construct(PDO $pdo) {
        $this->pdo = $pdo;
    }

    // ──────────────────────────────────────────────
    //  PUBLIC ENDPOINTS
    // ──────────────────────────────────────────────

    public function recommend(): void {
        $session = Auth::verifyToken(Auth::getTokenFromRequest());
        $buyerId = null;
        $buyerRawId = null;

        if ($session && $session['user_type'] === 'buyer') {
            $buyerId = (int) $session['user_id'];
            $buyerRawId = $this->resolveRawBuyerId($buyerId);
        }

        if ($buyerId && $buyerRawId) {
            $data = $this->hybridRecommend($buyerId, $buyerRawId);
        } else {
            $data = $this->bayesianTopRated();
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

    // ──────────────────────────────────────────────
    //  PART 1: BAYESIAN AVERAGE (WR)
    // ──────────────────────────────────────────────

    private function bayesianAverage(float $productAvg, int $voteCount, float $globalAvg, int $minVotes): float {
        $num = ($voteCount / ($voteCount + $minVotes)) * $productAvg;
        $den = ($minVotes / ($voteCount + $minVotes)) * $globalAvg;
        return $num + $den;
    }

    private function bayesianTopRated(int $limit = self::TOP_N_RESULTS): array {
        $model = new Replacement($this->pdo);
        $candidates = $model->getAllCatalogWithRatings();

        if (empty($candidates)) return [];

        $globalAvg = $this->computeGlobalAverage($candidates);

        foreach ($candidates as &$item) {
            $v = (int) $item['review_count'];
            $R = (float) $item['avg_rating'];
            $item['bayesian_score'] = $this->bayesianAverage($R, $v, $globalAvg, self::MIN_VOTES_THRESHOLD);
            $item['final_score'] = $item['bayesian_score'];
        }
        unset($item);

        usort($candidates, function ($a, $b) {
            return $b['final_score'] <=> $a['final_score'];
        });

        $top = array_slice($candidates, 0, $limit);
        return $this->formatProducts($top);
    }

    // ──────────────────────────────────────────────
    //  PART 2: CONTENT-BASED FILTERING
    // ──────────────────────────────────────────────

    private function buildUserProfile(int $buyerId, int $buyerRawId): array {
        $stmt = $this->pdo->prepare(
            "SELECT DISTINCT v.id_model, m.id_brand
             FROM vehicle v
             JOIN model m ON v.id_model = m.id
             WHERE v.id_buyer = ?"
        );
        $stmt->execute([$buyerRawId]);
        $vehicles = $stmt->fetchAll(PDO::FETCH_ASSOC);

        $vehicleModelIds = array_map('intval', array_column($vehicles, 'id_model'));
        $vehicleBrandIds = array_map('intval', array_unique(array_column($vehicles, 'id_brand')));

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
        $stmt->execute([$buyerRawId]);
        $preferredCategories = array_map('intval', $stmt->fetchAll(PDO::FETCH_COLUMN));

        $stmt = $this->pdo->prepare(
            "SELECT DISTINCT search_query FROM search_history WHERE id_buyer = ? ORDER BY created_at DESC LIMIT 10"
        );
        $stmt->execute([$buyerRawId]);
        $searchTerms = array_column($stmt->fetchAll(PDO::FETCH_ASSOC), 'search_query');

        return [
            'vehicle_model_ids'   => $vehicleModelIds,
            'vehicle_brand_ids'   => $vehicleBrandIds,
            'preferred_categories'=> $preferredCategories,
            'search_terms'        => $searchTerms,
        ];
    }

    private function computeAffinity(int $replacementId, int $categoryId, int $brandId, string $productName, string $productDescription, array $profile, array $compatibilityMap, array $categoryCompatCache): float {
        $score = 0.0;

        $compatModelIds = $compatibilityMap[$replacementId] ?? [];

        $matchedModels = array_intersect($compatModelIds, $profile['vehicle_model_ids']);
        if (!empty($matchedModels)) {
            $score += self::BOOST_VEHICLE_COMPATIBLE;
        }

        $productBrandId = $brandId;
        if ($productBrandId && in_array($productBrandId, $profile['vehicle_brand_ids'], true)) {
            $score += self::BOOST_VEHICLE_COMPATIBLE * 0.5;
        }

        if ($categoryId && in_array($categoryId, $profile['preferred_categories'], true)) {
            $score += self::BOOST_PREFERRED_CATEGORY;
        }

        foreach ($profile['search_terms'] as $term) {
            $term = mb_strtolower(trim($term));
            if ($term === '') continue;

            $nameLower = mb_strtolower($productName);
            if (mb_strlen($term) >= 3 && mb_strlen($nameLower) >= 3) {
                $dist = levenshtein($term, $nameLower);
                $maxLen = max(mb_strlen($term), mb_strlen($nameLower));
                $similarity = 1 - ($dist / $maxLen);

                if ($similarity >= 0.6) {
                    $score += self::BOOST_LEVENSHTEIN_MATCH * $similarity;
                }
            }

            if (mb_strlen($term) >= 3 && mb_strlen($productDescription) >= 3) {
                $descLower = mb_strtolower($productDescription);
                $distDesc = levenshtein($term, $descLower);
                $maxLenDesc = max(mb_strlen($term), mb_strlen($descLower));
                $simDesc = 1 - ($distDesc / $maxLenDesc);

                if ($simDesc >= 0.6) {
                    $score += self::BOOST_LEVENSHTEIN_MATCH * 0.5 * $simDesc;
                }
            }

            if (str_contains($nameLower, $term) || str_contains($productDescription, $term)) {
                $score += self::BOOST_SEARCH_TERM_MATCH;
            }
        }

        return $score;
    }

    // ──────────────────────────────────────────────
    //  PART 3: HYBRID RANKING ENGINE
    // ──────────────────────────────────────────────

    private function hybridRecommend(int $buyerId, int $buyerRawId): array {
        $model = new Replacement($this->pdo);
        $candidates = $model->getAllCatalogWithRatings();

        if (empty($candidates)) return [];

        $profile = $this->buildUserProfile($buyerId, $buyerRawId);

        $compatibilityMap = $this->buildCompatibilityMap();

        $globalAvg = $this->computeGlobalAverage($candidates);

        foreach ($candidates as &$item) {
            $v = (int) $item['review_count'];
            $R = (float) $item['avg_rating'];
            $replacementId = (int) $item['replacement_id'];
            $categoryId = $item['category_id'] ? (int) $item['category_id'] : null;
            $brandId = $item['brand_id'] ? (int) $item['brand_id'] : null;
            $productName = $item['name'] ?? '';
            $productDescription = $item['description'] ?? '';

            $bayesianScore = $this->bayesianAverage($R, $v, $globalAvg, self::MIN_VOTES_THRESHOLD);

            $affinityScore = $this->computeAffinity(
                $replacementId, $categoryId, $brandId,
                $productName, $productDescription,
                $profile, $compatibilityMap, []
            );

            $finalScore = ($bayesianScore * 0.4) + ($affinityScore * 0.6);

            $item['bayesian_score'] = $bayesianScore;
            $item['affinity_score'] = $affinityScore;
            $item['final_score']    = $finalScore;
        }
        unset($item);

        usort($candidates, function ($a, $b) {
            return $b['final_score'] <=> $a['final_score'];
        });

        $top = array_slice($candidates, 0, self::TOP_N_RESULTS);
        return $this->formatProducts($top);
    }

    // ──────────────────────────────────────────────
    //  HELPERS
    // ──────────────────────────────────────────────

    private function computeGlobalAverage(array $candidates): float {
        $totalRating = 0.0;
        $totalCount = 0;
        foreach ($candidates as $item) {
            $v = (int) $item['review_count'];
            if ($v > 0) {
                $totalRating += (float) $item['avg_rating'] * $v;
                $totalCount += $v;
            }
        }
        return $totalCount > 0 ? $totalRating / $totalCount : 3.0;
    }

    private function buildCompatibilityMap(): array {
        $model = new Replacement($this->pdo);
        $rows = $model->getAllCompatibilityMappings();

        $map = [];
        foreach ($rows as $row) {
            $replId = (int) $row['id_replacement'];
            $modelId = (int) $row['id_model'];
            if (!isset($map[$replId])) {
                $map[$replId] = [];
            }
            $map[$replId][] = $modelId;
        }
        return $map;
    }

    private function resolveRawBuyerId(int $sessionUserId): int {
        return $sessionUserId;
    }

    private function getFeaturedCategories(): array {
        $model = new Replacement($this->pdo);
        return $model->getCategoriesWithCount();
    }

    private function getRelatedProducts(int $catalogId): array {
        $detail = (new Replacement($this->pdo))->getReplacementDetail($catalogId);
        if (!$detail) return [];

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
