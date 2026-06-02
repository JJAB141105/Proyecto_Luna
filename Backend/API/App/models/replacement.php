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

    // Método para obtener los repuestos más populares segun la tabla qualification (ejemplo: top 4)
    public function getTopReplacements(int $limit = 4) {
        $sql = "SELECT r.id, r.name, r.description, b.name AS brand, COALESCE(c.price, 0) AS price,
                AVG(q.value) AS avg_rating
                FROM replacement r
                LEFT JOIN brand b ON r.id_brand = b.id
                LEFT JOIN catalog c ON r.id = c.id_replacement
                LEFT JOIN qualification q ON c.id = q.id_catalog
                GROUP BY r.id, r.name, r.description, b.name, c.price
                ORDER BY avg_rating DESC
                LIMIT ?";

        $stmt = $this->conn->prepare($sql);
        $stmt->bindValue(1, $limit, PDO::PARAM_INT);
        $stmt->execute();

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
}