<?php
namespace App\Models;

use PDO;

class Criticality {
    private PDO $conn;

    public function __construct(PDO $pdo) {
        $this->conn = $pdo;
    }

    // Método para obtener todas las criticidades
    public function getAllCriticalities(): array {
        $query = "SELECT * FROM Criticality";
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC) ?: [];
    }

    // Método para obtener una criticidad por ID
    public function getCriticalityById(int $id) {
        $query = "SELECT * FROM Criticality WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$id]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    // Método para crear una nueva criticidad
    public function createCriticality(string $name, string $description) {
        $query = "INSERT INTO Criticality (name, description) VALUES (?, ?)";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([$name, $description]);
    }

    // Método para actualizar una criticidad
    public function updateCriticality(int $id, string $name, string $description): bool {
        $query = "UPDATE Criticality SET name = ?, description = ? WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([$name, $description, $id]);
    }

    // Método para eliminar una criticidad
    public function deleteCriticality(int $id): bool {
        $query = "DELETE FROM Criticality WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([$id]);
    }
}