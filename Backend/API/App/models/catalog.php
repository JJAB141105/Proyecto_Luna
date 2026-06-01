<?php
namespace App\Models;

use PDO;

class Catalog {
    private PDO $conn;

    public function __construct(PDO $pdo) {
        $this->conn = $pdo;
    }

    // Método para obtener todos los catalogos
    public function getAllCatalogs() {
        $query = "SELECT * FROM catalog";
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    // Método para obtener un catalogo por ID
    public function getCatalogById(int $id) {
        $query = "SELECT * FROM catalog WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$id]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    // Método para crear un nuevo catalogo
    public function createCatalog(int $id_businessman, int $id_replacement, float $price) {
        $query = "INSERT INTO catalog (id_businessman, id_replacement, price) VALUES (?, ?, ?)";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([$id_businessman, $id_replacement, $price]);
    }

    // Método para actualizar un catalogo
    public function updateCatalog(int $id, int $id_businessman, int $id_replacement, float $price) {
        $query = "UPDATE catalog SET id_businessman = ?, id_replacement = ?, price = ? WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([$id_businessman, $id_replacement, $price, $id]);
    }

    // Método para eliminar un catalogo
    public function deleteCatalog(int $id) {
        $query = "DELETE FROM catalog WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([$id]);
    }
}