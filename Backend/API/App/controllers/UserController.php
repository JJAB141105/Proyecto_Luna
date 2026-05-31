<?php 
namespace App\Controllers;

use PDO;
use PDOException;

class UserController {
    private PDO $pdo;

    public function __construct(PDO $pdo) {
        $this->pdo = $pdo;
    }

    public function login(): void {
        if (!isset($_POST['email']) || !isset($_POST['password'])) {
            echo json_encode(['status' => 'error', 'message' => 'Datos incompletos']);
            exit();
        }

        $email = $_POST['email'];
        $password = $_POST['password'];

        try {
            $sql = "SELECT id, email, password FROM buyer WHERE email = ?";
            $gsent = $this->pdo->prepare($sql);
            $gsent->execute([$email]);
            $buyer = $gsent->fetch(PDO::FETCH_ASSOC);
        } catch (PDOException $e) {
            echo json_encode(['status' => 'error', 'message' => 'Error en la base de datos']);
            exit();
        }

        if (!$buyer) {
            echo json_encode(['status' => 'error', 'message' => 'No existe el usuario']);
            exit();
        }

        if (!password_verify($password, $buyer['password'])) {
            echo json_encode(['status' => 'error', 'message' => 'Contraseña incorrecta']);
            exit();
        }

        try {
            $sql_admin = "SELECT id FROM admin WHERE id_buyer = ?";
            $gsent_admin = $this->pdo->prepare($sql_admin);
            $gsent_admin->execute([$buyer['id']]);
            $admin = $gsent_admin->fetch(PDO::FETCH_ASSOC);
        } catch (PDOException $e) {
            echo json_encode(['status' => 'error', 'message' => 'Error en la base de datos']);
            exit();
        }

        if ($admin) {
            echo json_encode([
                'status' => 'success',
                'message' => 'Login exitoso',
                'user_type' => 'admin',
                'user_id' => $admin['id'],
                'redirect_url' => 'admin_dashboard.jsx'
            ]);
            exit();
        }

        try {
            $sql_businessman = "SELECT id FROM businessman WHERE id_buyer = ?";
            $gsent_businessman = $this->pdo->prepare($sql_businessman);
            $gsent_businessman->execute([$buyer['id']]);
            $businessman = $gsent_businessman->fetch(PDO::FETCH_ASSOC);
        } catch (PDOException $e) {
            echo json_encode(['status' => 'error', 'message' => 'Error en la base de datos']);
            exit();
        }

        if ($businessman) {
            echo json_encode([
                'status' => 'success',
                'message' => 'Login exitoso',
                'user_type' => 'businessman',
                'user_id' => $businessman['id'],
                'redirect_url' => 'businessman_dashboard.jsx'
            ]);
            exit();
        }

        try {
            $sql_mechanic = "SELECT id FROM mechanic WHERE id_buyer = ?";
            $gsent_mechanic = $this->pdo->prepare($sql_mechanic);
            $gsent_mechanic->execute([$buyer['id']]);
            $mechanic = $gsent_mechanic->fetch(PDO::FETCH_ASSOC);
        } catch (PDOException $e) {
            echo json_encode(['status' => 'error', 'message' => 'Error en la base de datos']);
            exit();
        }

        if ($mechanic) {
            echo json_encode([
                'status' => 'success',
                'message' => 'Login exitoso',
                'user_type' => 'mechanic',
                'user_id' => $mechanic['id'],
                'redirect_url' => 'mechanic_dashboard.jsx'
            ]);
            exit();
        }

        echo json_encode([
            'status' => 'success',
            'message' => 'Login exitoso',
            'user_type' => 'buyer',
            'user_id' => $buyer['id'],
            'redirect_url' => 'buyer_dashboard.jsx'
        ]);
        exit();
    }
}
