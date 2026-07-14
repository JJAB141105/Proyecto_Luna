<?php
namespace App\Controllers;

use App\Helpers\Auth;
use PDO;

class UserController {
    private PDO $pdo;

    public function __construct(PDO $pdo) {
        $this->pdo = $pdo;
    }

    public function deleteAccount(): void {
        $session = Auth::requireAuth();
        $userId = (int) $session['user_id'];
        $userType = $session['user_type'];

        $data = json_decode(file_get_contents("php://input"), true);
        $password = $data['password'] ?? '';

        if (empty($password)) {
            echo json_encode(['status' => 'error', 'message' => 'Contraseña requerida']);
            exit();
        }

        $buyerId = null;
        if ($userType === 'buyer') {
            $buyerId = $userId;
        } elseif ($userType === 'businessman') {
            $stmt = $this->pdo->prepare("SELECT id_buyer FROM businessman WHERE id = ?");
            $stmt->execute([$userId]);
            $row = $stmt->fetch(PDO::FETCH_ASSOC);
            $buyerId = $row['id_buyer'] ?? null;
        } elseif ($userType === 'admin') {
            $stmt = $this->pdo->prepare("SELECT id_buyer FROM admin WHERE id = ?");
            $stmt->execute([$userId]);
            $row = $stmt->fetch(PDO::FETCH_ASSOC);
            $buyerId = $row['id_buyer'] ?? null;
        }

        if (!$buyerId) {
            echo json_encode(['status' => 'error', 'message' => 'Usuario no encontrado']);
            exit();
        }

        $stmt = $this->pdo->prepare("SELECT password FROM buyer WHERE id = ?");
        $stmt->execute([$buyerId]);
        $buyer = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$buyer || !password_verify($password, $buyer['password'])) {
            echo json_encode(['status' => 'error', 'message' => 'Contraseña incorrecta']);
            exit();
        }

        $this->pdo->prepare("DELETE FROM sessions WHERE user_id = ?")->execute([$buyerId]);
        $this->pdo->prepare("DELETE FROM refresh_tokens WHERE user_id = ?")->execute([$buyerId]);

        if ($userType === 'businessman') {
            $this->pdo->prepare("DELETE FROM sessions WHERE user_id = ? AND user_type = 'businessman'")->execute([$userId]);
            $this->pdo->prepare("DELETE FROM refresh_tokens WHERE user_id = ? AND user_type = 'businessman'")->execute([$userId]);
        } elseif ($userType === 'admin') {
            $this->pdo->prepare("DELETE FROM sessions WHERE user_id = ? AND user_type = 'admin'")->execute([$userId]);
            $this->pdo->prepare("DELETE FROM refresh_tokens WHERE user_id = ? AND user_type = 'admin'")->execute([$userId]);
        }

        $stmt = $this->pdo->prepare("DELETE FROM buyer WHERE id = ?");
        $stmt->execute([$buyerId]);

        echo json_encode(['status' => 'success', 'message' => 'Cuenta eliminada correctamente']);
    }

    public function login(): void {
        $data = json_decode(file_get_contents("php://input"), true);

        $email      = trim($data['email'] ?? '');
        $password   = $data['password'] ?? '';
        $rememberMe = !empty($data['remember_me']);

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
            $userId = (int) $admin['id'];
            $userType = 'admin';
            $redirect = 'admin_dashboard.jsx';

            $accessToken = Auth::generateAccessToken($userId, $userType);

            // admin always gets long refresh for convenience
            $refreshToken = Auth::generateRefreshToken($userId, $userType, 30 * 24 * 3600);

            echo json_encode([
                'status' => 'success',
                'message' => 'Login exitoso',
                'data' => [
                    'access_token' => $accessToken,
                    'refresh_token' => $refreshToken,
                    'refresh_expires_in' => 30 * 24 * 3600,
                    'user_type' => $userType,
                    'user_id' => $userId,
                    'redirect_url' => $redirect,
                ],
            ]);
            exit();
        }

        $stmtBusiness = $this->pdo->prepare("SELECT id FROM businessman WHERE id_buyer = ?");
        $stmtBusiness->execute([$buyer['id']]);
        $businessman = $stmtBusiness->fetch(PDO::FETCH_ASSOC);

        if ($businessman) {
            $userId = (int) $businessman['id'];
            $userType = 'businessman';
            $redirect = 'businessman_dashboard.jsx';

            $accessToken = Auth::generateAccessToken($userId, $userType);
            $refreshTtl = $rememberMe ? 30 * 24 * 3600 : 24 * 3600;
            $refreshToken = Auth::generateRefreshToken($userId, $userType, $refreshTtl);

            echo json_encode([
                'status' => 'success',
                'message' => 'Login exitoso',
                'data' => [
                    'access_token' => $accessToken,
                    'refresh_token' => $refreshToken,
                    'refresh_expires_in' => $refreshTtl,
                    'user_type' => $userType,
                    'user_id' => $userId,
                    'redirect_url' => $redirect,
                ],
            ]);
            exit();
        }

        // buyer
        $userId = (int) $buyer['id'];
        $userType = 'buyer';
        $redirect = 'buyer_dashboard.jsx';

        $accessToken = Auth::generateAccessToken($userId, $userType);
        $refreshTtl = $rememberMe ? 30 * 24 * 3600 : 24 * 3600;
        $refreshToken = Auth::generateRefreshToken($userId, $userType, $refreshTtl);

        echo json_encode([
            'status' => 'success',
            'message' => 'Login exitoso',
            'data' => [
                'access_token' => $accessToken,
                'refresh_token' => $refreshToken,
                'refresh_expires_in' => $refreshTtl,
                'user_type' => $userType,
                'user_id' => $userId,
                'redirect_url' => $redirect,
            ],
        ]);
        exit();
    }
}
