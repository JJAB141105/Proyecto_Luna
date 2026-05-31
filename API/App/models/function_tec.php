<?php 
namespace App\Models;

use PDO;

class Function_tec {
    private PDO $conn;

    public function __construct(PDO $pdo) {
        $this->conn = $pdo;
    }

    // Método para obtener todas las funciones técnicas
    public function getAllFunctions(): array {
        $query = "SELECT * FROM Function_tec";
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC) ?: [];
    }

    // Método para obtener una función técnica por ID
    public function getFunctionById(int $id) {
        $query = "SELECT * FROM Function_tec WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$id]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    // Método para crear una nueva función técnica
    public function createFunction(string $name, string $description) {
        $query = "INSERT INTO Function_tec (name, description) VALUES (?, ?)";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([$name, $description]);
    }

    // Método para actualizar una función técnica
    public function updateFunction(int $id, string $name, string $description): bool {
        $query = "UPDATE Function_tec SET name = ?, description = ? WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([$name, $description, $id]);
    }

    // Método para eliminar una función técnica
    public function deleteFunction(int $id): bool {
        $query = "DELETE FROM Function_tec WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([$id]);
    }
}