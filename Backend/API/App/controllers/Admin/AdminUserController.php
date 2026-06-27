<?php
namespace App\Controllers;

use App\Helpers\Auth;
use PDO;

class AdminUserController {
    private PDO $pdo;

    public function __construct(PDO $pdo) {
        $this->pdo = $pdo;
    }

    public function handle(): void {
        Auth::requireAdmin();
        $method = $_SERVER['REQUEST_METHOD'];
        $input = $method === 'POST' ? json_decode(file_get_contents('php://input'), true) : [];
        $action = $input['action'] ?? $_GET['action'] ?? '';

        if ($method === 'GET') {
            match ($action) {
                'list' => $this->listUsers(),
                default => $this->notFound()
            };
        } elseif ($method === 'POST') {
            match ($action) {
                'create' => $this->createUser($input),
                'update' => $this->updateUser($input),
                'delete' => $this->deleteUser($input),
                default => $this->notFound()
            };
        } else {
            $this->notFound();
        }
    }

    private function listUsers(): void {
        $sql = "SELECT b.id, b.name, b.lastname, b.email, b.phone, b.address, b.ci,
                       CASE
                           WHEN a.id IS NOT NULL THEN 'admin'
                           WHEN bm.id IS NOT NULL THEN 'businessman'
                           ELSE 'buyer'
                       END AS role
                FROM buyer b
                LEFT JOIN admin a ON a.id_buyer = b.id
                LEFT JOIN businessman bm ON bm.id_buyer = b.id
                ORDER BY b.name ASC, b.lastname ASC";

        $rows = $this->pdo->query($sql)->fetchAll(PDO::FETCH_ASSOC);
        echo json_encode(['status' => 'success', 'data' => $rows]);
        exit();
    }

    private function createUser(array $input): void {
        $name = trim($input['name'] ?? '');
        $lastname = trim($input['lastname'] ?? '');
        $email = trim($input['email'] ?? '');
        $password = $input['password'] ?? '';

        if ($name === '' || $lastname === '' || $email === '' || $password === '') {
            $this->error(400, 'Nombre, apellido, email y contraseña son obligatorios');
        }

        $check = $this->pdo->prepare("SELECT id FROM buyer WHERE email = ?");
        $check->execute([$email]);
        if ($check->fetch()) {
            $this->error(400, 'El email ya está registrado');
        }

        $hash = password_hash($password, PASSWORD_DEFAULT);
        $stmt = $this->pdo->prepare(
            "INSERT INTO buyer (name, lastname, email, password, phone, address, ci) VALUES (?, ?, ?, ?, ?, ?, ?)"
        );
        $stmt->execute([
            $name, $lastname, $email, $hash,
            trim($input['phone'] ?? ''),
            trim($input['address'] ?? ''),
            trim($input['ci'] ?? ''),
        ]);

        echo json_encode(['status' => 'success', 'message' => 'Usuario creado', 'data' => ['id' => (int) $this->pdo->lastInsertId()]]);
        exit();
    }

    private function updateUser(array $input): void {
        $id = (int) ($input['id'] ?? 0);
        if ($id <= 0) $this->error(400, 'ID requerido');

        $fields = [];
        $params = [];

        foreach (['name', 'lastname', 'email', 'phone', 'address', 'ci'] as $col) {
            if (isset($input[$col])) {
                $fields[] = "$col = ?";
                $params[] = trim($input[$col]);
            }
        }

        if (!empty($input['password'])) {
            $fields[] = "password = ?";
            $params[] = password_hash($input['password'], PASSWORD_DEFAULT);
        }

        if (empty($fields)) {
            $this->error(400, 'No hay campos para actualizar');
        }

        $params[] = $id;
        $this->pdo->prepare("UPDATE buyer SET " . implode(', ', $fields) . " WHERE id = ?")->execute($params);

        echo json_encode(['status' => 'success', 'message' => 'Usuario actualizado']);
        exit();
    }

    private function deleteUser(array $input): void {
        $id = (int) ($input['id'] ?? 0);
        if ($id <= 0) $this->error(400, 'ID requerido');

        $this->pdo->prepare("DELETE FROM buyer WHERE id = ?")->execute([$id]);
        echo json_encode(['status' => 'success', 'message' => 'Usuario eliminado']);
        exit();
    }

    private function notFound(): void {
        http_response_code(404);
        echo json_encode(['status' => 'error', 'message' => 'Acción no válida']);
        exit();
    }

    private function error(int $code, string $message): void {
        http_response_code($code);
        echo json_encode(['status' => 'error', 'message' => $message]);
        exit();
    }
}
