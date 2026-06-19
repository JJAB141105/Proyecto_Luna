<?php 
namespace App\Models;

use PDO;

class Model {
    private PDO $conn;

    public function __construct(PDO $pdo) {
        $this->conn = $pdo;
    }

    // Método para obtener todos los modelos
    public function getAllModels() {
        $query = "SELECT * FROM model";
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    // Método para obtener un modelo por ID
    public function getModelById(int $id) {
        $query = "SELECT * FROM model WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$id]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    // Método para crear un nuevo modelo
    public function createModel(string $name, string $description, int $id_brand) {
        $query = "INSERT INTO model (name, description, id_brand) VALUES (?, ?, ?)";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([$name, $description, $id_brand]);
    }

    // Método para actualizar un modelo
    public function updateModel(int $id, string $name, string $description, int $id_brand) {
        $query = "UPDATE model SET name = ?, description = ?, id_brand = ? WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([$name, $description, $id_brand, $id]);
    }

    // Método para eliminar un modelo
    public function deleteModel(int $id) {
        $query = "DELETE FROM model WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([$id]);
    }

    public function getModelsByBrand(int $id_brand): array {
        $query = "SELECT id, name FROM model WHERE id_brand = ? ORDER BY name";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$id_brand]);
        return $stmt->fetchAll(PDO::FETCH_ASSOC) ?: [];
    }
}