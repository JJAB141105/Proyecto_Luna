<?php 
namespace App\Models;

use PDO;

class Compatibility {
    private PDO $conn;

    public function __construct(PDO $pdo) {
        $this->conn = $pdo;
    }

    // Método para obtener todas las compatibilidades
    public function getAllCompatibilities() {
        $query = "SELECT * FROM compatibility";
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    // Método para obtener una compatibilidad por ID
    public function getCompatibilityById(int $id) {
        $query = "SELECT * FROM compatibility WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$id]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    // Método para crear una nueva compatibilidad
    public function createCompatibility(int $id_replacement, int $id_model, int $start_year, int $end_year) {
        $query = "INSERT INTO compatibility (id_replacement, id_model, start_year, end_year) VALUES (?, ?, ?, ?)";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([$id_replacement, $id_model, $start_year, $end_year]);
    }

    // Método para actualizar una compatibilidad
    public function updateCompatibility(int $id, int $id_replacement, int $id_model, int $start_year, int $end_year) {
        $query = "UPDATE compatibility SET id_replacement = ?, id_model = ?, start_year = ?, end_year = ? WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([$id_replacement, $id_model, $start_year, $end_year, $id]);
    }

    // Método para eliminar una compatibilidad
    public function deleteCompatibility(int $id) {
        $query = "DELETE FROM compatibility WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([$id]);
    }
}