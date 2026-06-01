<?php
namespace App\Models;

use PDO;

class Qualification {
    private PDO $conn;

    public function __construct(PDO $pdo)
    {
        $this->conn = $pdo;
    }

    // Método para obtener todas las calificaciones
    public function getAllQualifications() {
        $query = "SELECT * FROM qualification";
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    // Método para obtener una calificación por ID
    public function getQualificationById(int $id) {
        $query = "SELECT * FROM qualification WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$id]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    // Método para crear un nuevo calificacion
    public function createQualification(int $id_buyer, int $id_catalog, float $value) {
        $query = "INSERT INTO qualification (id_buyer, id_catalog, value) VALUES (?, ?, ?)";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([$id_buyer, $id_catalog, $value]);
    }

    // Método para actualizar una calificación existente
    public function updateQualification(int $id, int $id_buyer, int $id_catalog, float $value) {
        $query = "UPDATE qualification SET id_buyer = ?, id_catalog = ?, value = ? WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([$id_buyer, $id_catalog, $value, $id]);
    }

    // Metodo para eliminar una calificacion
    public function deleteQualification(int $id) {
        $query = "DELETE FROM qualification WHERE id = ?";
        $stmt = $$this->conn->prepare($query);
        return $stmt->execute([$id]);
    }
}