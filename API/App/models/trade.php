<?php 
namespace App\Models;

use PDO;

class Trade {
    private PDO $conn;

    public function __construct(PDO $pdo) {
        $this->conn = $pdo;
    }

    // Método para obtener todos los comercios
    public function getAllTrades() {
        $query = "SELECT * FROM trade";
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    // Método para obtener un comercio por ID
    public function getTradeById(int $id) {
        $query = "SELECT * FROM trade WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$id]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    // Método para crear un nuevo comercio
    public function createTrade(string $name, string $address, string $id_fiscal) {
        $query = "INSERT INTO trade (name, address, id_fiscal) VALUES (?, ?, ?)";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([$name, $address, $id_fiscal]);
    }

    // Método para actualizar un comercio
    public function updateTrade(int $id, string $name, string $address, string $id_fiscal) {
        $query = "UPDATE trade SET name = ?, address = ?, id_fiscal = ? WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([$name, $address, $id_fiscal, $id]);
        return $stmt->execute();
    }

    // Método para eliminar un comercio
    public function deleteTrade(int $id) {
        $query = "DELETE FROM trade WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([$id]);
    }
}
