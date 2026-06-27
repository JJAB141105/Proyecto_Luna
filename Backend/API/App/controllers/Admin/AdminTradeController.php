<?php
namespace App\Controllers;

use App\Helpers\Auth;
use PDO;

class AdminTradeController {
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
                'list' => $this->listTrades(),
                default => $this->notFound()
            };
        } elseif ($method === 'POST') {
            match ($action) {
                'create' => $this->createTrade($input),
                'update' => $this->updateTrade($input),
                'delete' => $this->deleteTrade($input),
                default => $this->notFound()
            };
        } else {
            $this->notFound();
        }
    }

    private function listTrades(): void {
        $sql = "SELECT t.id, t.name, t.address, t.id_fiscal,
                       (SELECT COUNT(*) FROM businessman WHERE id_trade = t.id) AS businessman_count
                FROM trade t
                ORDER BY t.name ASC";

        $rows = $this->pdo->query($sql)->fetchAll(PDO::FETCH_ASSOC);
        echo json_encode(['status' => 'success', 'data' => $rows]);
        exit();
    }

    private function createTrade(array $input): void {
        $name = trim($input['name'] ?? '');
        if ($name === '') $this->error(400, 'El nombre del comercio es obligatorio');

        $this->pdo->prepare("INSERT INTO trade (name, address, id_fiscal) VALUES (?, ?, ?)")->execute([
            $name,
            trim($input['address'] ?? ''),
            trim($input['id_fiscal'] ?? ''),
        ]);

        echo json_encode(['status' => 'success', 'message' => 'Comercio creado', 'data' => ['id' => (int) $this->pdo->lastInsertId()]]);
        exit();
    }

    private function updateTrade(array $input): void {
        $id = (int) ($input['id'] ?? 0);
        if ($id <= 0) $this->error(400, 'ID requerido');

        $this->pdo->prepare("UPDATE trade SET name = ?, address = ?, id_fiscal = ? WHERE id = ?")->execute([
            trim($input['name'] ?? ''),
            trim($input['address'] ?? ''),
            trim($input['id_fiscal'] ?? ''),
            $id,
        ]);

        echo json_encode(['status' => 'success', 'message' => 'Comercio actualizado']);
        exit();
    }

    private function deleteTrade(array $input): void {
        $id = (int) ($input['id'] ?? 0);
        if ($id <= 0) $this->error(400, 'ID requerido');

        $this->pdo->prepare("DELETE FROM trade WHERE id = ?")->execute([$id]);
        echo json_encode(['status' => 'success', 'message' => 'Comercio eliminado']);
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
