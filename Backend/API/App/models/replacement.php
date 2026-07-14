<?php
namespace App\Models;

use PDO;

class Replacement {
    private PDO $conn;

    public function __construct(PDO $pdo) {
        $this->conn = $pdo;
    }

    public function getAllReplacements() {
        $query = "SELECT * FROM replacement";
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function getReplacementById(int $id) {
        $query = "SELECT * FROM replacement WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$id]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    public function createReplacement(string $name, ?int $id_function_tec, ?int $id_brand, ?int $id_criticality, string $description) {
        $query = "INSERT INTO replacement (name, id_function_tec, id_brand, id_criticality, description) VALUES (?, ?, ?, ?, ?)";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([$name, $id_function_tec, $id_brand, $id_criticality, $description]);
    }

    public function updateReplacement(int $id, string $name, ?int $id_function_tec, ?int $id_brand, ?int $id_criticality, string $description) {
        $query = "UPDATE replacement SET name = ?, id_function_tec = ?, id_brand = ?, id_criticality = ?, description = ? WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([$name, $id_function_tec, $id_brand, $id_criticality, $description, $id]);
    }

    public function deleteReplacement(int $id) {
        $query = "DELETE FROM replacement WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([$id]);
    }

    public function searchReplacements(string $query) {
        $searchTerm = "%{$query}%";

        $sql = "SELECT c.id, r.name, r.description,
                       c.image_url, c.price,
                       b.name AS brand, t.name AS trade_name
                FROM catalog c
                INNER JOIN replacement r ON c.id_replacement = r.id
                INNER JOIN businessman bm ON c.id_businessman = bm.id
                INNER JOIN trade t ON bm.id_trade = t.id
                LEFT JOIN brand b ON r.id_brand = b.id
                WHERE (r.name LIKE ? OR b.name LIKE ?) AND c.stock > 0
                GROUP BY c.id, r.name, r.description, c.image_url, c.price, b.name, t.name
                ORDER BY r.name ASC";

        $stmt = $this->conn->prepare($sql);
        $stmt->execute([$searchTerm, $searchTerm]);

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function searchReplacementsFiltered(array $filters): array {
        $conditions = ['c.stock > 0'];
        $params = [];

        if (!empty($filters['query'])) {
            $conditions[] = '(r.name LIKE ? OR b.name LIKE ? OR t.name LIKE ?)';
            $term = '%' . $filters['query'] . '%';
            $params[] = $term;
            $params[] = $term;
            $params[] = $term;
        }

        if (!empty($filters['category'])) {
            $conditions[] = 'r.id_function_tec = ?';
            $params[] = (int) $filters['category'];
        }

        if (!empty($filters['brand'])) {
            $conditions[] = 'r.id_brand = ?';
            $params[] = (int) $filters['brand'];
        }

        $where = 'WHERE ' . implode(' AND ', $conditions);

        $having = [];
        $havingParams = [];

        if (isset($filters['min_price']) && $filters['min_price'] !== '') {
            $having[] = 'c.price >= ?';
            $havingParams[] = (float) $filters['min_price'];
        }

        if (isset($filters['max_price']) && $filters['max_price'] !== '') {
            $having[] = 'c.price <= ?';
            $havingParams[] = (float) $filters['max_price'];
        }

        if (isset($filters['min_rating']) && $filters['min_rating'] !== '') {
            $having[] = 'COALESCE(AVG(q.value), 0) >= ?';
            $havingParams[] = (float) $filters['min_rating'];
        }

        $havingClause = '';
        if ($having) {
            $havingClause = 'HAVING ' . implode(' AND ', $having);
        }

        $allowedSort = [
            'price_asc'  => 'c.price ASC',
            'price_desc' => 'c.price DESC',
            'rating_desc' => 'avg_rating DESC',
            'name_asc'   => 'r.name ASC',
        ];
        $sortSql = $allowedSort['rating_desc'];
        if (!empty($filters['sort']) && isset($allowedSort[$filters['sort']])) {
            $sortSql = $allowedSort[$filters['sort']];
        }

        $page = max(1, (int) ($filters['page'] ?? 1));
        $limit = max(1, min(100, (int) ($filters['limit'] ?? 12)));
        $offset = ($page - 1) * $limit;

        $countSql = "SELECT COUNT(*) AS total FROM (
            SELECT c.id
            FROM catalog c
            INNER JOIN replacement r ON c.id_replacement = r.id
            INNER JOIN businessman bm ON c.id_businessman = bm.id
            INNER JOIN trade t ON bm.id_trade = t.id
            LEFT JOIN brand b ON r.id_brand = b.id
            LEFT JOIN qualification q ON c.id = q.id_catalog
            {$where}
            GROUP BY c.id
            {$havingClause}
        ) AS sub";

        $countStmt = $this->conn->prepare($countSql);
        $countStmt->execute(array_merge($params, $havingParams));
        $total = (int) $countStmt->fetchColumn();

        $dataSql = "SELECT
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
            {$havingClause}
            ORDER BY {$sortSql}
            LIMIT " . (int) $limit . " OFFSET " . (int) $offset;

        $dataStmt = $this->conn->prepare($dataSql);
        $allParams = array_merge($params, $havingParams);
        $dataStmt->execute($allParams);
        $rows = $dataStmt->fetchAll(PDO::FETCH_ASSOC);

        return [
            'data' => $rows,
            'meta' => [
                'total' => $total,
                'page' => $page,
                'limit' => $limit,
            ],
        ];
    }

    public function getReplacementDetail(int $catalogId): ?array {
        $sql = "SELECT
                c.id,
                r.id AS replacement_id,
                r.name,
                r.description,
                c.image_url,
                c.price,
                b.id AS brand_id,
                b.name AS brand,
                ft.id AS category_id,
                ft.name AS category,
                cr.name AS criticality,
                t.name AS trade_name,
                t.address AS trade_address,
                t.phone AS trade_phone,
                t.description AS trade_description,
                t.latitude AS trade_latitude,
                t.longitude AS trade_longitude,
                c.stock,
                COALESCE(AVG(q.value), 0) AS avg_rating,
                COUNT(DISTINCT q.id) AS review_count
            FROM catalog c
            INNER JOIN replacement r ON c.id_replacement = r.id
            INNER JOIN businessman bm ON c.id_businessman = bm.id
            INNER JOIN trade t ON bm.id_trade = t.id
            LEFT JOIN brand b ON r.id_brand = b.id
            LEFT JOIN Function_tec ft ON r.id_function_tec = ft.id
            LEFT JOIN Criticality cr ON r.id_criticality = cr.id
            LEFT JOIN qualification q ON c.id = q.id_catalog
            WHERE c.id = ? AND c.stock > 0
            GROUP BY c.id, r.id, r.name, r.description, c.image_url, c.price, b.id, b.name, ft.id, ft.name, cr.name, t.name, t.address, t.phone, t.description, t.latitude, t.longitude, c.stock";

        $stmt = $this->conn->prepare($sql);
        $stmt->execute([$catalogId]);
        $result = $stmt->fetch(PDO::FETCH_ASSOC);

        return $result ?: null;
    }

    public function getCommentsByReplacement(int $id_replacement): array {
        $sql = "SELECT
                cm.id,
                cm.message,
                cm.id_buyer,
                cm.created_at,
                cm.last_update,
                b.name AS buyer_name,
                b.lastname AS buyer_lastname
            FROM comment cm
            JOIN buyer b ON cm.id_buyer = b.id
            JOIN catalog c ON cm.id_catalog = c.id
            WHERE c.id_replacement = ?
            ORDER BY cm.last_update DESC";

        $stmt = $this->conn->prepare($sql);
        $stmt->execute([$id_replacement]);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function getCompatibilityByReplacement(int $id_replacement): array {
        $sql = "SELECT
                cp.start_year,
                cp.end_year,
                m.name AS model_name,
                br.name AS brand_name
            FROM compatibility cp
            JOIN model m ON cp.id_model = m.id
            JOIN brand br ON m.id_brand = br.id
            WHERE cp.id_replacement = ?
            ORDER BY br.name, m.name";

        $stmt = $this->conn->prepare($sql);
        $stmt->execute([$id_replacement]);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function getTopReplacements(int $limit = 4) {
        $limit = max(1, $limit);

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
            WHERE c.stock > 0
            GROUP BY c.id, r.id, r.name, r.description, c.image_url, c.price, b.name, ft.name, t.name
            ORDER BY avg_rating DESC, c.price ASC
            LIMIT " . (int) $limit;
        $stmt = $this->conn->prepare($sql);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function getAllCatalogWithRatings(): array {
        $sql = "SELECT
                c.id,
                r.id AS replacement_id,
                r.name,
                r.description,
                c.image_url,
                c.price,
                b.id AS brand_id,
                b.name AS brand,
                ft.id AS category_id,
                ft.name AS category,
                t.id AS trade_id,
                t.name AS trade_name,
                c.stock,
                COALESCE(AVG(q.value), 0) AS avg_rating,
                COUNT(DISTINCT q.id) AS review_count
            FROM catalog c
            INNER JOIN replacement r ON c.id_replacement = r.id
            INNER JOIN businessman bm ON c.id_businessman = bm.id
            INNER JOIN trade t ON bm.id_trade = t.id
            LEFT JOIN brand b ON r.id_brand = b.id
            LEFT JOIN Function_tec ft ON r.id_function_tec = ft.id
            LEFT JOIN qualification q ON c.id = q.id_catalog
            WHERE c.stock > 0
            GROUP BY c.id, r.id, r.name, r.description, c.image_url, c.price,
                     b.id, b.name, ft.id, ft.name, t.id, t.name, c.stock
            ORDER BY c.id ASC";

        $stmt = $this->conn->prepare($sql);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function getAllCompatibilityMappings(): array {
        $sql = "SELECT comp.id_replacement, comp.id_model, m.id_brand,
                       comp.start_year, comp.end_year
                FROM compatibility comp
                JOIN model m ON comp.id_model = m.id";
        $stmt = $this->conn->prepare($sql);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function getCategoriesWithCount(): array {
        $sql = "SELECT ft.id, ft.name,
                COUNT(DISTINCT c.id) AS count
            FROM Function_tec ft
            INNER JOIN replacement r ON r.id_function_tec = ft.id
            INNER JOIN catalog c ON c.id_replacement = r.id AND c.stock > 0
            INNER JOIN businessman bm ON c.id_businessman = bm.id
            INNER JOIN trade t ON bm.id_trade = t.id
            GROUP BY ft.id, ft.name
            ORDER BY ft.name ASC";

        $stmt = $this->conn->prepare($sql);
        $stmt->execute();

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
}
