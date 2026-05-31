<?php 
namespace App\Models;

use PDO;

class Admin {
    private PDO $conn;

    // Tipamos el constructor para asegurarnos de que reciba una conexión PDO
    public function __construct(PDO $pdo) {
        $this->conn = $pdo;
    }

    // Método para obtener todos los administradores
    public function getAllAdmins(): array {
        $query = "SELECT * FROM buyer b JOIN admin a ON b.id = a.id_buyer";
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC) ?: []; // Evita retornar false si está vacío
    }

    // Método para obtener un administrador por ID
    public function getAdminById(int $id) {
        $query = "SELECT * FROM buyer b JOIN admin a ON b.id = a.id_buyer WHERE a.id = ?";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$id]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    // Método para crear un nuevo administrador
    public function createAdmin(int $id_buyer): bool {
        $query = "INSERT INTO admin (id_buyer) VALUES (?)";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$id_buyer]);
        return $stmt->rowCount() > 0; // Retorna true si se insertó correctamente
    }

    // Método para actualizar un administrador
    public function updateAdmin(int $id, string $name, string $lastname, string $ci, string $phone, string $address, string $email, string $password): bool {
        $query = "UPDATE buyer b JOIN admin a ON b.id = a.id_buyer SET b.name = ?, b.lastname = ?, b.ci = ?, b.phone = ?, b.address = ?, b.email = ?, b.password = ? WHERE a.id = ?";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$name, $lastname, $ci, $phone, $address, $email, $password, $id]);
        return $stmt->rowCount() > 0; // Retorna true si se actualizó correctamente
    }

    // Método para eliminar un administrador
    public function deleteAdmin(int $id): bool {
        $query = "DELETE FROM admin WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$id]);
        return $stmt->rowCount() > 0; // Retorna true si se eliminó correctamente
    }
}
