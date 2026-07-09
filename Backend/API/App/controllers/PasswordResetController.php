<?php
namespace App\Controllers;

use PDO;

class PasswordResetController {
    private PDO $pdo;

    public function __construct(PDO $pdo) {
        $this->pdo = $pdo;
    }

    public function requestReset(): void {
        $data = json_decode(file_get_contents('php://input'), true);
        $identifier = trim($data['identifier'] ?? '');

        if ($identifier === '') {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'Ingresa tu correo electrónico o cédula.']);
            exit();
        }

        $stmt = $this->pdo->prepare(
            "SELECT id, email, phone, name, lastname FROM buyer WHERE email = ? OR ci = ?"
        );
        $stmt->execute([$identifier, $identifier]);
        $user = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$user) {
            http_response_code(404);
            echo json_encode(['status' => 'error', 'message' => 'No encontramos una cuenta con ese identificador.']);
            exit();
        }

        $email = $user['email'];
        $phone = $user['phone'];

        $maskedEmail = $email ? substr($email, 0, 2) . str_repeat('*', strpos($email, '@') - 2) . substr($email, strpos($email, '@')) : null;
        $maskedPhone = $phone ? '******' . substr($phone, -4) : null;

        echo json_encode([
            'status' => 'success',
            'data' => [
                'user_id' => (int) $user['id'],
                'email' => $maskedEmail,
                'phone' => $maskedPhone,
                'has_email' => !empty($email),
                'has_phone' => !empty($phone),
            ],
        ]);
        exit();
    }

    public function sendCode(): void {
        try {
            $data = json_decode(file_get_contents('php://input'), true);
            $userId = (int) ($data['user_id'] ?? 0);
            $channel = trim($data['channel'] ?? '');

            if (!$userId || !in_array($channel, ['email', 'phone'], true)) {
                http_response_code(400);
                echo json_encode(['status' => 'error', 'message' => 'Datos inválidos.']);
                exit();
            }

            $stmt = $this->pdo->prepare("SELECT id, email, phone FROM buyer WHERE id = ?");
            $stmt->execute([$userId]);
            $user = $stmt->fetch(PDO::FETCH_ASSOC);

            if (!$user) {
                http_response_code(404);
                echo json_encode(['status' => 'error', 'message' => 'Usuario no encontrado.']);
                exit();
            }

            $code = str_pad((string) mt_rand(0, 999999), 6, '0', STR_PAD_LEFT);
            $expiresAt = date('Y-m-d H:i:s', time() + 900);

            $stmt = $this->pdo->prepare(
                "INSERT INTO password_resets (user_id, email, code, channel, expires_at) VALUES (?, ?, ?, ?, ?)"
            );
            $stmt->execute([$userId, $user['email'], $code, $channel, $expiresAt]);

            error_log("[PASSWORD_RESET] User {$userId} ({$user['email']}): code={$code} channel={$channel}");

            echo json_encode([
                'status' => 'success',
                'message' => 'Código enviado correctamente.',
                'debug_code' => $code,
            ]);
            exit();
        } catch (\Throwable $e) {
            http_response_code(500);
            echo json_encode(['status' => 'error', 'message' => 'Error al generar el código: ' . $e->getMessage()]);
            exit();
        }
    }

    public function verifyCode(): void {
        try {
            $data = json_decode(file_get_contents('php://input'), true);
            $userId = (int) ($data['user_id'] ?? 0);
            $code = trim($data['code'] ?? '');

            if (!$userId || $code === '') {
                http_response_code(400);
                echo json_encode(['status' => 'error', 'message' => 'Código requerido.']);
                exit();
            }

            $stmt = $this->pdo->prepare(
                "SELECT id FROM password_resets
                 WHERE user_id = ? AND code = ? AND used = 0 AND expires_at > NOW()
                 ORDER BY id DESC LIMIT 1"
            );
            $stmt->execute([$userId, $code]);
            $reset = $stmt->fetch(PDO::FETCH_ASSOC);

            if (!$reset) {
                http_response_code(400);
                echo json_encode(['status' => 'error', 'message' => 'Código inválido o expirado.']);
                exit();
            }

            $stmt = $this->pdo->prepare("UPDATE password_resets SET used = 1 WHERE id = ?");
            $stmt->execute([$reset['id']]);

            $resetToken = bin2hex(random_bytes(32));
            $tokenExpires = date('Y-m-d H:i:s', time() + 600);
            $stmt = $this->pdo->prepare(
                "INSERT INTO password_resets (user_id, email, code, channel, expires_at, used)
                 VALUES (?, '', ?, 'reset_token', ?, 1)"
            );
            $stmt->execute([$userId, $resetToken, $tokenExpires]);

            echo json_encode([
                'status' => 'success',
                'message' => 'Código verificado correctamente.',
                'data' => ['reset_token' => $resetToken],
            ]);
            exit();
        } catch (\Throwable $e) {
            http_response_code(500);
            echo json_encode(['status' => 'error', 'message' => 'Error al verificar el código: ' . $e->getMessage()]);
            exit();
        }
    }

    public function resetPassword(): void {
        try {
            $data = json_decode(file_get_contents('php://input'), true);
            $userId = (int) ($data['user_id'] ?? 0);
            $resetToken = trim($data['reset_token'] ?? '');
            $newPassword = $data['new_password'] ?? '';

            if (!$userId || $resetToken === '' || $newPassword === '') {
                http_response_code(400);
                echo json_encode(['status' => 'error', 'message' => 'Todos los campos son requeridos.']);
                exit();
            }

            if (strlen($newPassword) < 6) {
                http_response_code(400);
                echo json_encode(['status' => 'error', 'message' => 'La contraseña debe tener al menos 6 caracteres.']);
                exit();
            }

            $stmt = $this->pdo->prepare(
                "SELECT id FROM password_resets
                 WHERE user_id = ? AND code = ? AND channel = 'reset_token' AND used = 1 AND expires_at > NOW()
                 ORDER BY id DESC LIMIT 1"
            );
            $stmt->execute([$userId, $resetToken]);
            $valid = $stmt->fetch(PDO::FETCH_ASSOC);

            if (!$valid) {
                http_response_code(400);
                echo json_encode(['status' => 'error', 'message' => 'Token de restablecimiento inválido o expirado.']);
                exit();
            }

            $hashed = password_hash($newPassword, PASSWORD_DEFAULT);
            $stmt = $this->pdo->prepare("UPDATE buyer SET password = ? WHERE id = ?");
            $stmt->execute([$hashed, $userId]);

            $stmt = $this->pdo->prepare("DELETE FROM password_resets WHERE user_id = ?");
            $stmt->execute([$userId]);

            $stmt = $this->pdo->prepare("DELETE FROM sessions WHERE user_id = ?");
            $stmt->execute([$userId]);

            $stmt = $this->pdo->prepare("DELETE FROM refresh_tokens WHERE user_id = ?");
            $stmt->execute([$userId]);

            echo json_encode([
                'status' => 'success',
                'message' => 'Contraseña restablecida correctamente. Ahora puedes iniciar sesión.',
            ]);
            exit();
        } catch (\Throwable $e) {
            http_response_code(500);
            echo json_encode(['status' => 'error', 'message' => 'Error al restablecer la contraseña: ' . $e->getMessage()]);
            exit();
        }
    }
}
