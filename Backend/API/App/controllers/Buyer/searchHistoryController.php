<?php
namespace App\Controllers;

use App\Helpers\Auth;
use PDO;

class SearchHistoryController {
    private PDO $pdo;

    public function __construct(PDO $pdo) {
        $this->pdo = $pdo;
    }

    /**
     * Resuelve el buyer.id real a partir de la sesión.
     *
     * Para rol 'buyer'  → user_id ES buyer.id.
     * Para 'admin'     → busca admin.id_buyer.
     * Para 'businessman' → busca businessman.id_buyer.
     */
    private function resolveBuyerId(array $session): int {
        $userId  = (int) $session['user_id'];
        $userType = $session['user_type'] ?? 'buyer';

        if ($userType === 'buyer') {
            return $userId;
        }

        $table = $userType === 'admin' ? 'admin' : 'businessman';
        $stmt = $this->pdo->prepare("SELECT id_buyer FROM {$table} WHERE id = ?");
        $stmt->execute([$userId]);
        $row = $stmt->fetch(PDO::FETCH_ASSOC);

        return $row ? (int) $row['id_buyer'] : $userId;
    }

    public function handle(): void {
        $method = $_SERVER['REQUEST_METHOD'];

        match ($method) {
            'POST'   => $this->save(),
            'GET'    => $this->index(),
            'DELETE' => $this->delete(),
            default  => $this->methodNotAllowed(),
        };
    }

    private function save(): void {
        $session = Auth::requireAuth();
        $buyerId = $this->resolveBuyerId($session);

        $data = json_decode(file_get_contents('php://input'), true);
        $query = trim($data['search_query'] ?? '');

        if ($query === '') {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'El término de búsqueda es requerido.']);
            exit();
        }

        $stmt = $this->pdo->prepare(
            "SELECT id FROM search_history WHERE id_buyer = ? AND search_query = ?"
        );
        $stmt->execute([$buyerId, $query]);
        $existing = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($existing) {
            $stmt = $this->pdo->prepare(
                "UPDATE search_history SET created_at = NOW() WHERE id = ?"
            );
            $stmt->execute([(int) $existing['id']]);
        } else {
            $stmt = $this->pdo->prepare(
                "INSERT INTO search_history (id_buyer, search_query, created_at) VALUES (?, ?, NOW())"
            );
            $stmt->execute([$buyerId, $query]);
        }

        echo json_encode(['status' => 'success', 'message' => 'Búsqueda registrada.']);
        exit();
    }

    private function index(): void {
        $session = Auth::requireAuth();
        $buyerId = $this->resolveBuyerId($session);

        $stmt = $this->pdo->prepare(
            "SELECT id, search_query, created_at
             FROM search_history
             WHERE id_buyer = ?
             ORDER BY created_at DESC
             LIMIT 10"
        );
        $stmt->execute([$buyerId]);
        $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

        $items = array_map(fn($r) => [
            'id'           => (int) $r['id'],
            'search_query' => $r['search_query'],
            'created_at'   => $r['created_at'],
        ], $rows);

        echo json_encode(['status' => 'success', 'data' => $items]);
        exit();
    }

    private function delete(): void {
        $session = Auth::requireAuth();
        $buyerId = $this->resolveBuyerId($session);

        $id = isset($_GET['id']) ? (int) $_GET['id'] : 0;
        if ($id <= 0) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'ID de búsqueda requerido.']);
            exit();
        }

        $stmt = $this->pdo->prepare(
            "DELETE FROM search_history WHERE id = ? AND id_buyer = ?"
        );
        $stmt->execute([$id, $buyerId]);

        echo json_encode(['status' => 'success', 'message' => 'Búsqueda eliminada.']);
        exit();
    }

    public function clear(): void {
        $session = Auth::requireAuth();
        $buyerId = $this->resolveBuyerId($session);

        $stmt = $this->pdo->prepare("DELETE FROM search_history WHERE id_buyer = ?");
        $stmt->execute([$buyerId]);

        echo json_encode(['status' => 'success', 'message' => 'Historial limpiado.']);
        exit();
    }

    private function methodNotAllowed(): void {
        http_response_code(405);
        echo json_encode(['status' => 'error', 'message' => 'Método no permitido.']);
        exit();
    }
}
