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
}