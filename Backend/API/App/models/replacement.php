<?php
namespace App\Models;

use PDO;

class Replacement {
    private PDO $conn;

    public function __construct(PDO $pdo) {
        $this->conn = $pdo;
    }

    // Método para obtener todos los repuestos
    public function getAllReplacements() {
        $query = "SELECT * FROM replacement";
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    // Método para obtener un repuesto por ID
    public function getReplacementById(int $id) {
        $query = "SELECT * FROM replacement WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$id]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    // Método para crear un nuevo repuesto
    public function createReplacement(string $name, int $id_function_tec, int $id_brand, int $id_criticality, string $description) {
        $query = "INSERT INTO replacement (name, id_function_tec, id_brand, id_criticality, description) VALUES (?, ?, ?, ?, ?)";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([$name, $id_function_tec, $id_brand, $id_criticality, $description]);
    }

    // Método para actualizar un repuesto
    public function updateReplacement(int $id, string $name, int $id_function_tec, int $id_brand, int $id_criticality, string $description) {
        $query = "UPDATE replacement SET name = ?, id_function_tec = ?, id_brand = ?, id_criticality = ?, description = ? WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([$name, $id_function_tec, $id_brand, $id_criticality, $description, $id]);
    }

    // Método para eliminar un repuesto
    public function deleteReplacement(int $id) {
        $query = "DELETE FROM replacement WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([$id]);
    }

    // Método para buscar repuestos por nombre o marca
    public function searchReplacements(string $query) {
        $searchTerm = "%{$query}%";

        $sql = "SELECT r.id, r.name, r.description, b.name AS brand, COALESCE(c.price, 0) AS price
                FROM replacement r
                LEFT JOIN brand b ON r.id_brand = b.id
                LEFT JOIN catalog c ON r.id = c.id_replacement
                WHERE r.name LIKE ? OR b.name LIKE ?
                GROUP BY r.id, r.name, r.description, b.name, c.price
                ORDER BY r.name ASC";

        $stmt = $this->conn->prepare($sql);
        $stmt->execute([$searchTerm, $searchTerm]);

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    // Método para buscar repuestos con filtros avanzados
    public function searchReplacementsFiltered(array $filters): array {
        $conditions = [];
        $params = [];

        if (!empty($filters['query'])) {
            $conditions[] = '(r.name LIKE ? OR b.name LIKE ?)';
            $term = '%' . $filters['query'] . '%';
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

        $where = '';
        if ($conditions) {
            $where = 'WHERE ' . implode(' AND ', $conditions);
        }

        $having = [];
        $havingParams = [];

        if (isset($filters['min_price']) && $filters['min_price'] !== '') {
            $having[] = 'COALESCE(MIN(c.price), 0) >= ?';
            $havingParams[] = (float) $filters['min_price'];
        }

        if (isset($filters['max_price']) && $filters['max_price'] !== '') {
            $having[] = 'COALESCE(MIN(c.price), 0) <= ?';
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
            'price_asc'  => 'MIN(c.price) ASC',
            'price_desc' => 'MIN(c.price) DESC',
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
            SELECT r.id
            FROM replacement r
            LEFT JOIN brand b ON r.id_brand = b.id
            LEFT JOIN catalog c ON r.id = c.id_replacement
            LEFT JOIN qualification q ON c.id = q.id_catalog
            {$where}
            GROUP BY r.id
            {$havingClause}
        ) AS sub";

        $countStmt = $this->conn->prepare($countSql);
        $countStmt->execute(array_merge($params, $havingParams));
        $total = (int) $countStmt->fetchColumn();

        $dataSql = "SELECT
                r.id,
                r.name,
                r.description,
                b.name AS brand,
                ft.name AS category,
                COALESCE(MIN(c.price), 0) AS price,
                COALESCE(AVG(q.value), 0) AS avg_rating,
                COUNT(DISTINCT q.id) AS review_count
            FROM replacement r
            LEFT JOIN brand b ON r.id_brand = b.id
            LEFT JOIN Function_tec ft ON r.id_function_tec = ft.id
            LEFT JOIN catalog c ON r.id = c.id_replacement
            LEFT JOIN qualification q ON c.id = q.id_catalog
            {$where}
            GROUP BY r.id, r.name, r.description, b.name, ft.name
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

    // Método para obtener detalles completos de un repuesto
    public function getReplacementDetail(int $id): ?array {
        $sql = "SELECT
                r.id,
                r.name,
                r.description,
                b.id AS brand_id,
                b.name AS brand,
                ft.id AS category_id,
                ft.name AS category,
                cr.name AS criticality,
                COALESCE(MIN(c.price), 0) AS price,
                COALESCE(AVG(q.value), 0) AS avg_rating,
                COUNT(DISTINCT q.id) AS review_count
            FROM replacement r
            LEFT JOIN brand b ON r.id_brand = b.id
            LEFT JOIN Function_tec ft ON r.id_function_tec = ft.id
            LEFT JOIN Criticality cr ON r.id_criticality = cr.id
            LEFT JOIN catalog c ON r.id = c.id_replacement
            LEFT JOIN qualification q ON c.id = q.id_catalog
            WHERE r.id = ?
            GROUP BY r.id, r.name, r.description, b.id, b.name, ft.id, ft.name, cr.name";

        $stmt = $this->conn->prepare($sql);
        $stmt->execute([$id]);
        $result = $stmt->fetch(PDO::FETCH_ASSOC);

        return $result ?: null;
    }

    // Método para obtener comentarios de un repuesto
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

    // Método para obtener la compatibilidad de un repuesto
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

    // Método para obtener los repuestos mejor calificados
    public function getTopReplacements(int $limit = 4) {
        $limit = max(1, $limit);

        $sql = "SELECT
                r.id,
                r.name,
                r.description,
                b.name AS brand,
                ft.name AS category,
                COALESCE(MIN(c.price), 0) AS price,
                COALESCE(AVG(q.value), 0) AS avg_rating,
                COUNT(DISTINCT q.id) AS review_count
            FROM replacement r
            LEFT JOIN brand b ON r.id_brand = b.id
            LEFT JOIN Function_tec ft ON r.id_function_tec = ft.id
            LEFT JOIN catalog c ON r.id = c.id_replacement
            LEFT JOIN qualification q ON c.id = q.id_catalog
            GROUP BY r.id, r.name, r.description, b.name, ft.name
            ORDER BY avg_rating DESC, price ASC
            LIMIT " . (int) $limit;
        $stmt = $this->conn->prepare($sql);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    // Método para obtener las categorías con conteo de repuestos
    public function getCategoriesWithCount(): array {
        $sql = "SELECT ft.id, ft.name,
                COUNT(r.id) AS count
            FROM Function_tec ft
            LEFT JOIN replacement r ON r.id_function_tec = ft.id
            GROUP BY ft.id, ft.name
            ORDER BY ft.name ASC";

        $stmt = $this->conn->prepare($sql);
        $stmt->execute();

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
}