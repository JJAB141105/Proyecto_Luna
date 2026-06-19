<?php
namespace App\Models;

use PDO;

class Buyer {
    private PDO $conn;

    public function __construct(PDO $pdo) {
        $this->conn = $pdo;
    }

    // Método para obtener todos los compradores
    public function getAllBuyers() {
        $query = "SELECT * FROM buyer";
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    // Método para obtener un comprador por ID
    public function getBuyerById(int $id) {
        $query = "SELECT * FROM buyer WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$id]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    // Método para crear un nuevo comprador
    public function createBuyer(string $name, string $lastname, string $ci, string $phone, string $address, string $email, string $password) {
        $query = "INSERT INTO buyer (name, lastname, ci, phone, address, email, password) VALUES (?, ?, ?, ?, ?, ?, ?)";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([$name, $lastname, $ci, $phone, $address, $email, $password]);
    }

    // Método para actualizar un comprador
    public function updateBuyer(int $id, string $name, string $lastname, string $ci, string $phone, string $address, string $email, string $password) {
        $query = "UPDATE buyer SET name = ?, lastname = ?, ci = ?, phone = ?, address = ?, email = ?, password = ? WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([$name, $lastname, $ci, $phone, $address, $email, $password, $id]);
    }

    // Método para eliminar un comprador
    public function deleteBuyer(int $id) {
        $query = "DELETE FROM buyer WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([$id]);
    }

    public function updateBuyerPartial(int $id, array $fields): bool {
        $allowed = ['name', 'lastname', 'email', 'phone', 'address'];
        $sets = [];
        $params = [];
        foreach ($allowed as $f) {
            if (array_key_exists($f, $fields)) {
                $sets[] = "$f = ?";
                $params[] = $fields[$f];
            }
        }
        if (empty($sets)) return false;
        $params[] = $id;
        $query = "UPDATE buyer SET " . implode(', ', $sets) . " WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute($params);
    }
}
