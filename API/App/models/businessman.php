<?php
namespace App\Models;

use PDO;

class Businessman {
    private PDO $conn;

    public function __construct(PDO $pdo) {
        $this->conn = $pdo;
    }

    // Método para obtener todos los businessman
    public function getAllBusinessmen(): array {
        $query = "SELECT * FROM buyer b JOIN businessman bm ON b.id = bm.id_buyer JOIN trade t ON bm.id_trade = t.id";
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC) ?: [];
    }

    // Método para obtener un businessman por ID
    public function getBusinessmanById(int $id) {
        $query = "SELECT * FROM buyer b JOIN businessman bm ON b.id = bm.id_buyer JOIN trade t ON bm.id_trade = t.id WHERE bm.id = ?";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$id]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    // Método para crear un nuevo businessman
    public function createBusinessman(int $id_buyer, int $id_trade) {
        $query = "INSERT INTO businessman (id_buyer, id_trade) VALUES (?, ?)";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([$id_buyer, $id_trade]);
    }

    // Método para actualizar un businessman
    public function updateBusinessman(int $id, string $name, string $lastname, string $ci, string $phone, string $address, string $email, string $password): bool {
        $query = "UPDATE buyer b JOIN businessman bm ON b.id = bm.id_buyer SET b.name = ?, b.lastname = ?, b.ci = ?, b.phone = ?, b.address = ?, b.email = ?, b.password = ? WHERE bm.id = ?";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$name, $lastname, $ci, $phone, $address, $email, $password, $id]);
        return $stmt->rowCount() > 0; // Retorna true si se actualizó correctamente
    }

    // Método para eliminar un businessman
    public function deleteBusinessman(int $id): bool {
        $query = "DELETE FROM businessman WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$id]);
        return $stmt->rowCount() > 0; // Retorna true si se eliminó correctamente
    }
}