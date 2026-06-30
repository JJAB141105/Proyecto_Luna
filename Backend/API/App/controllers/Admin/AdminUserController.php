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
                'upgrade_to_seller' => $this->upgradeToSeller($input),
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
                       END AS role,
                       bm.id_trade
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
        $role = $input['role'] ?? 'buyer';

        if ($name === '' || $lastname === '' || $email === '' || $password === '') {
            $this->error(400, 'Nombre, apellido, email y contraseña son obligatorios');
        }

        if (!in_array($role, ['buyer', 'businessman'], true)) {
            $this->error(400, 'Rol no válido. Use buyer o businessman');
        }

        $check = $this->pdo->prepare("SELECT id FROM buyer WHERE email = ?");
        $check->execute([$email]);
        if ($check->fetch()) {
            $this->error(400, 'El email ya está registrado');
        }

        $hash = password_hash($password, PASSWORD_DEFAULT);

        try {
            $this->pdo->beginTransaction();

            $stmt = $this->pdo->prepare(
                "INSERT INTO buyer (name, lastname, email, password, phone, address, ci) VALUES (?, ?, ?, ?, ?, ?, ?)"
            );
            $stmt->execute([
                $name, $lastname, $email, $hash,
                trim($input['phone'] ?? ''),
                trim($input['address'] ?? ''),
                trim($input['ci'] ?? ''),
            ]);
            $buyerId = (int) $this->pdo->lastInsertId();

            if ($role === 'businessman') {
                $idTrade = !empty($input['id_trade']) ? (int) $input['id_trade'] : null;

                if (!$idTrade && !empty($input['new_trade_name'])) {
                    $tradeStmt = $this->pdo->prepare(
                        "INSERT INTO trade (name, address, id_fiscal, phone) VALUES (?, ?, ?, ?)"
                    );
                    $tradeStmt->execute([
                        trim($input['new_trade_name']),
                        trim($input['new_trade_address'] ?? ''),
                        trim($input['new_trade_id_fiscal'] ?? ''),
                        trim($input['new_trade_phone'] ?? ''),
                    ]);
                    $idTrade = (int) $this->pdo->lastInsertId();
                }

                if (!$idTrade) {
                    $this->pdo->rollBack();
                    $this->error(400, 'Debes seleccionar o crear un comercio para el vendedor');
                }

                $bmStmt = $this->pdo->prepare(
                    "INSERT INTO businessman (id_buyer, id_trade) VALUES (?, ?)"
                );
                $bmStmt->execute([$buyerId, $idTrade]);
            }

            $this->pdo->commit();
        } catch (\Throwable $th) {
            $this->pdo->rollBack();
            $this->error(500, 'Error al crear el usuario: ' . $th->getMessage());
        }

        echo json_encode(['status' => 'success', 'message' => 'Usuario creado', 'data' => ['id' => $buyerId ?? null]]);
        exit();
    }

    private function upgradeToSeller(array $input): void {
        $idBuyer = (int) ($input['id_buyer'] ?? 0);
        if ($idBuyer <= 0) $this->error(400, 'ID de comprador requerido');

        $checkBuyer = $this->pdo->prepare("SELECT id FROM buyer WHERE id = ?");
        $checkBuyer->execute([$idBuyer]);
        if (!$checkBuyer->fetch()) {
            $this->error(404, 'El comprador no existe');
        }

        $checkBm = $this->pdo->prepare("SELECT id FROM businessman WHERE id_buyer = ?");
        $checkBm->execute([$idBuyer]);
        if ($checkBm->fetch()) {
            $this->error(400, 'Este usuario ya es vendedor');
        }

        try {
            $this->pdo->beginTransaction();

            $idTrade = !empty($input['id_trade']) ? (int) $input['id_trade'] : null;

            if (!$idTrade) {
                $tradeStmt = $this->pdo->prepare(
                    "INSERT INTO trade (name, address, id_fiscal, phone, description) VALUES (?, ?, ?, ?, ?)"
                );
                $tradeStmt->execute([
                    trim($input['new_trade_name'] ?? ''),
                    trim($input['new_trade_address'] ?? ''),
                    trim($input['new_trade_id_fiscal'] ?? ''),
                    trim($input['new_trade_phone'] ?? ''),
                    trim($input['new_trade_description'] ?? ''),
                ]);
                $idTrade = (int) $this->pdo->lastInsertId();
            }

            if (!$idTrade) {
                $this->pdo->rollBack();
                $this->error(400, 'Debes seleccionar o crear un comercio');
            }

            $bmStmt = $this->pdo->prepare(
                "INSERT INTO businessman (id_buyer, id_trade) VALUES (?, ?)"
            );
            $bmStmt->execute([$idBuyer, $idTrade]);

            $this->pdo->commit();
        } catch (\Throwable $th) {
            $this->pdo->rollBack();
            $this->error(500, 'Error al ascender a vendedor: ' . $th->getMessage());
        }

        echo json_encode(['status' => 'success', 'message' => 'Usuario ascendido a vendedor correctamente']);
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
