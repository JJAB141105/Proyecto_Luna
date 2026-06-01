<?php
namespace App\Controllers;

use PDO;

class RegisterController {
    private PDO $pdo;

    public function __construct(PDO $pdo) {
        $this->pdo = $pdo;
    }

    public function register(): void {
        $data = json_decode(file_get_contents("php://input"), true);

        $name     = trim($data['nombres'] ?? '');
        $lastname = trim($data['apellidos'] ?? '');
        $ci       = trim($data['cedula'] ?? '');
        $phone    = trim($data['telefono'] ?? '');
        $address  = trim($data['direccion'] ?? '');
        $email    = trim($data['email'] ?? '');
        $password = $data['password'] ?? '';

        if (empty($name) || empty($lastname) || empty($email) || empty($password)) {
            echo json_encode([
                'status'  => 'error',
                'message' => 'Campos obligatorios: nombres, apellidos, correo electrónico, contraseña.',
            ]);
            exit();
        }

        $check = $this->pdo->prepare("SELECT id FROM buyer WHERE email = ?");
        $check->execute([$email]);
        if ($check->fetch()) {
            echo json_encode([
                'status'  => 'error',
                'message' => 'El correo electrónico ya está registrado.',
            ]);
            exit();
        }

        $hashed = password_hash($password, PASSWORD_DEFAULT);

        $sql = "INSERT INTO buyer (name, lastname, ci, phone, address, email, password)
                VALUES (?, ?, ?, ?, ?, ?, ?)";
        $stmt = $this->pdo->prepare($sql);
        $stmt->execute([$name, $lastname, $ci, $phone, $address, $email, $hashed]);

        if ($stmt->rowCount() > 0) {
            echo json_encode([
                'status'  => 'success',
                'message' => 'Registro exitoso. Ahora puedes iniciar sesión.',
            ]);
        } else {
            echo json_encode([
                'status'  => 'error',
                'message' => 'Error al registrar el usuario.',
            ]);
        }
    }
}
