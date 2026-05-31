<?php 
namespace App\Models;

use PDO;

class Brand {
    private PDO $conn;

    public function __construct(PDO $pdo) {
        $this->conn = $pdo;
    }

    // Método para obtener todas las marcas
    public function getAllBrands() {
        $query = "SELECT * FROM brand";
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    // Método para obtener una marca por ID
    public function getBrandById(int $id) {
        $query = "SELECT * FROM brand WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$id]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    // Método para crear una nueva marca
    public function createBrand(string $name, string $description) {
        $query = "INSERT INTO brand (name, description) VALUES (?, ?)";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([$name, $description]);
    }

    // Método para actualizar una marca
    public function updateBrand(int $id, string $name, string $description) {
        $query = "UPDATE brand SET name = ?, description = ? WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([$name, $description, $id]);
    }

    // Método para eliminar una marca
    public function deleteBrand(int $id) {
        $query = "DELETE FROM brand WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([$id]);
    }
}