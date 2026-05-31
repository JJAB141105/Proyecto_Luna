<?php 
namespace App\Models;

// ESTA COMENTADO PORQUE NO ME DIO CHANCE DE TERMINARLO

// use PDO;

// class Vehicle {
//     private PDO $conn;

//     public function __construct(PDO $pdo) {
//         $this->conn = $pdo;
//     }

//     // Método para obtener todos los vehículos
//     public function getAllVehicles() {
//         $query = "SELECT * FROM vehicle";
//         $stmt = $this->conn->prepare($query);
//         $stmt->execute();
//         return $stmt->fetchAll(PDO::FETCH_ASSOC);
//     }

//     // Método para obtener un vehículo por ID
//     public function getVehicleById(int $id) {
//         $query = "SELECT * FROM vehicle WHERE id = ?";
//         $stmt = $this->conn->prepare($query);
//         $stmt->execute([$id]);
//         return $stmt->fetch(PDO::FETCH_ASSOC);
//     }

//     // Método para crear un nuevo vehículo
//     public function createVehicle(string $plate, int $year, int $id_model, int $id_buyer) {
//         $query = "INSERT INTO vehicle (plate, year, id_model, id_buyer) VALUES (?, ?, ?, ?)";
//         $stmt = $this->conn->prepare($query);
//         return $stmt->execute([$plate, $year, $id_model, $id_buyer]);
//     }

//     // Metodo para actualizar de un vehiculo
//     public function update(int $id, int $plata, int $year, int $id_model, int $id_buyer) {
//         $query
//     }
// }