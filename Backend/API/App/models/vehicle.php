<?php 
namespace App\Models;

use PDO;

class Vehicle {
    private PDO $conn;

    public function __construct(PDO $pdo) {
        $this->conn = $pdo;
    }

    public function getAllVehicles(): array {
        $query = "SELECT * FROM vehicle";
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC) ?: [];
    }

    public function getVehicleById(int $id) {
        $query = "SELECT * FROM vehicle WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$id]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    public function createVehicle(string $plate, int $year, int $id_model, int $id_buyer): bool {
        $query = "INSERT INTO vehicle (plate, year, id_model, id_buyer) VALUES (?, ?, ?, ?)";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$plate, $year, $id_model, $id_buyer]);
        return $stmt->rowCount() > 0;
    }

    public function updateVehicle(int $id, string $plate, int $year, int $id_model, int $id_buyer): bool {
        $query = "UPDATE vehicle SET plate = ?, year = ?, id_model = ?, id_buyer = ? WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$plate, $year, $id_model, $id_buyer, $id]);
        return $stmt->rowCount() > 0;
    }

    public function deleteVehicle(int $id): bool {
        $query = "DELETE FROM vehicle WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$id]);
        return $stmt->rowCount() > 0;
    }
}
