<?php
namespace App\Helpers;

use PDO;

class Auth {
    private static ?PDO $pdo = null;

    public static function init(PDO $pdo): void {
        self::$pdo = $pdo;
    }

    // ── Access Token (short-lived, 1 hour) ──

    public static function generateAccessToken(int $userId, string $userType): string {
        $token = bin2hex(random_bytes(64));
        $expiresAt = date('Y-m-d H:i:s', strtotime('+1 hour'));
        $stmt = self::$pdo->prepare(
            "INSERT INTO sessions (user_id, user_type, token, expires_at) VALUES (?, ?, ?, ?)"
        );
        $stmt->execute([$userId, $userType, $token, $expiresAt]);
        return $token;
    }

    public static function verifyToken(?string $token): ?array {
        if (!$token) return null;
        $stmt = self::$pdo->prepare(
            "SELECT user_id, user_type FROM sessions WHERE token = ? AND expires_at > NOW()"
        );
        $stmt->execute([$token]);
        $session = $stmt->fetch(PDO::FETCH_ASSOC);
        return $session ?: null;
    }

    public static function revokeToken(?string $token): void {
        if (!$token) return;
        $stmt = self::$pdo->prepare("DELETE FROM sessions WHERE token = ?");
        $stmt->execute([$token]);
    }

    // ── Refresh Token (long-lived, variable TTL) ──

    public static function generateRefreshToken(int $userId, string $userType, int $ttlSeconds): string {
        $token = bin2hex(random_bytes(64));
        $expiresAt = date('Y-m-d H:i:s', time() + $ttlSeconds);
        $stmt = self::$pdo->prepare(
            "INSERT INTO refresh_tokens (user_id, user_type, token, expires_at) VALUES (?, ?, ?, ?)"
        );
        $stmt->execute([$userId, $userType, $token, $expiresAt]);
        return $token;
    }

    public static function verifyRefreshToken(?string $token): ?array {
        if (!$token) return null;
        $stmt = self::$pdo->prepare(
            "SELECT id, user_id, user_type FROM refresh_tokens WHERE token = ? AND expires_at > NOW()"
        );
        $stmt->execute([$token]);
        return $stmt->fetch(PDO::FETCH_ASSOC) ?: null;
    }

    public static function revokeRefreshToken(?string $token): void {
        if (!$token) return;
        $stmt = self::$pdo->prepare("DELETE FROM refresh_tokens WHERE token = ?");
        $stmt->execute([$token]);
    }

    public static function revokeAllUserRefreshTokens(int $userId): void {
        $stmt = self::$pdo->prepare("DELETE FROM refresh_tokens WHERE user_id = ?");
        $stmt->execute([$userId]);
    }

    // ── Token extraction and auth guards ──

    public static function getTokenFromRequest(): ?string {
        $header = $_SERVER['HTTP_AUTHORIZATION'] ?? '';

        if (empty($header) && function_exists('getallheaders')) {
            $headers = getallheaders();
            foreach ($headers as $name => $value) {
                if (strtolower($name) === 'authorization') {
                    $header = $value;
                    break;
                }
            }
        }

        if (preg_match('/^Bearer\s+(.+)$/i', $header, $matches)) {
            return $matches[1];
        }
        return null;
    }

    public static function requireAuth(): array {
        $token = self::getTokenFromRequest();
        if (!$token) {
            http_response_code(401);
            echo json_encode(['status' => 'error', 'message' => 'Token de autenticación requerido']);
            exit();
        }
        $session = self::verifyToken($token);
        if (!$session) {
            http_response_code(401);
            echo json_encode(['status' => 'error', 'message' => 'Token inválido o expirado']);
            exit();
        }
        return $session;
    }

    public static function requireAdmin(): array {
        $session = self::requireAuth();
        if ($session['user_type'] !== 'admin') {
            http_response_code(403);
            echo json_encode(['status' => 'error', 'message' => 'Acceso denegado: se requiere rol de administrador']);
            exit();
        }
        return $session;
    }
}
