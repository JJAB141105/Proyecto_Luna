<?php
namespace App\Controllers;

use PDO;

class RegisterController {
    private PDO $pdo;

    public function __construct(PDO $pdo) {
        $this->pdo = $pdo;
    }

    public function register(): void {
        $name = $_POST['name'] ?? '';
        $lastname = $_POST['lastname'] ?? '';
        $ci = $_POST['ci'] ?? '';
        $phone = $_POST['phone'] ?? '';
        $address = $_POST['address'] ?? '';
        $email = $_POST['email'] ?? '';
        $password = $_POST['password'] ?? '';

        if (empty($name) || empty($lastname) || empty($email) || empty($password)) {
            echo json_encode(['status' => 'error', 'message' => 'Campos obligatorios faltantes']);
            exit();
        }

        $check = $this->pdo->prepare("SELECT id FROM buyer WHERE email = ?");
        $check->execute([$email]);
        if ($check->fetch()) {
            echo json_encode(['status' => 'error', 'message' => 'El email ya está registrado']);
            exit();
        }

        $sql = "INSERT INTO buyer (name, lastname, ci, phone, address, email, password) VALUES (?, ?, ?, ?, ?, ?, ?)";
        $stmt = $this->pdo->prepare($sql);
        $stmt->execute([$name, $lastname, $ci, $phone, $address, $email, password_hash($password, PASSWORD_DEFAULT)]);

        if ($stmt->rowCount() > 0) {
            echo json_encode([
                'status' => 'success',
                'message' => 'Registro exitoso',
                'user_id' => $this->pdo->lastInsertId()
            ]);
        } else {
            echo json_encode(['status' => 'error', 'message' => 'Error al registrar']);
        }
    }
}
