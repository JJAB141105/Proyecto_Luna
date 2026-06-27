<?php
namespace App\Controllers;

use App\Helpers\Auth;
use PDO;

class UserController {
    private PDO $pdo;

    public function __construct(PDO $pdo) {
        $this->pdo = $pdo;
    }

    public function login(): void {
        $data = json_decode(file_get_contents("php://input"), true);

        $email    = trim($data['email'] ?? '');
        $password = $data['password'] ?? '';

        if (empty($email) || empty($password)) {
            echo json_encode(['status' => 'error', 'message' => 'Correo y contraseña requeridos']);
            exit();
        }

        $stmt = $this->pdo->prepare("SELECT id, email, password FROM buyer WHERE email = ?");
        $stmt->execute([$email]);
        $buyer = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$buyer) {
            echo json_encode(['status' => 'error', 'message' => 'No existe el usuario']);
            exit();
        }

        if (!password_verify($password, $buyer['password'])) {
            echo json_encode(['status' => 'error', 'message' => 'Contraseña incorrecta']);
            exit();
        }

        $stmtAdmin = $this->pdo->prepare("SELECT id FROM admin WHERE id_buyer = ?");
        $stmtAdmin->execute([$buyer['id']]);
        $admin = $stmtAdmin->fetch(PDO::FETCH_ASSOC);

        if ($admin) {
            $token = Auth::generateToken((int) $admin['id'], 'admin');
            echo json_encode([
                'status'       => 'success',
                'message'      => 'Login exitoso',
                'user_type'    => 'admin',
                'user_id'      => (int) $admin['id'],
                'token'        => $token,
                'redirect_url' => 'admin_dashboard.jsx',
            ]);
            exit();
        }

        $stmtBusiness = $this->pdo->prepare("SELECT id FROM businessman WHERE id_buyer = ?");
        $stmtBusiness->execute([$buyer['id']]);
        $businessman = $stmtBusiness->fetch(PDO::FETCH_ASSOC);

        if ($businessman) {
            $token = Auth::generateToken((int) $businessman['id'], 'businessman');
            echo json_encode([
                'status'       => 'success',
                'message'      => 'Login exitoso',
                'user_type'    => 'businessman',
                'user_id'      => (int) $businessman['id'],
                'token'        => $token,
                'redirect_url' => 'businessman_dashboard.jsx',
            ]);
            exit();
        }

        $token = Auth::generateToken((int) $buyer['id'], 'buyer');
        echo json_encode([
            'status'       => 'success',
            'message'      => 'Login exitoso',
            'user_type'    => 'buyer',
            'user_id'      => (int) $buyer['id'],
            'token'        => $token,
            'redirect_url' => 'buyer_dashboard.jsx',
        ]);
        exit();
    }
}
