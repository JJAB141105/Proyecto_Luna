<?php
namespace App\Controllers;

use App\Helpers\Auth;
use PDO;

class RatingController {
    private PDO $pdo;

    public function __construct(PDO $pdo) {
        $this->pdo = $pdo;
    }

    public function addRating(): void {
        $session = Auth::requireAuth();
        $userId  = (int) $session['user_id'];

        $input = json_decode(file_get_contents('php://input'), true);

        $idReplacement = (int) ($input['id_replacement'] ?? 0);
        $rating        = (int) ($input['rating'] ?? 0);

        if ($idReplacement <= 0) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'ID de repuesto requerido']);
            exit();
        }

        if ($rating < 0 || $rating > 5) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'La calificación debe estar entre 0 y 5']);
            exit();
        }

        $existsStmt = $this->pdo->prepare("SELECT id FROM replacement WHERE id = ?");
        $existsStmt->execute([$idReplacement]);
        if (!$existsStmt->fetch()) {
            http_response_code(404);
            echo json_encode(['status' => 'error', 'message' => 'El repuesto no existe']);
            exit();
        }

        $catalogStmt = $this->pdo->prepare(
            "SELECT id FROM catalog WHERE id_replacement = ? ORDER BY price ASC LIMIT 1"
        );
        $catalogStmt->execute([$idReplacement]);
        $catalog = $catalogStmt->fetch(PDO::FETCH_ASSOC);

        if (!$catalog) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'No hay ofertas disponibles para esta pieza']);
            exit();
        }

        $idCatalog = (int) $catalog['id'];

        $checkStmt = $this->pdo->prepare(
            "SELECT q.id FROM qualification q
             JOIN catalog c ON q.id_catalog = c.id
             WHERE q.id_buyer = ? AND c.id_replacement = ?"
        );
        $checkStmt->execute([$userId, $idReplacement]);
        $existing = $checkStmt->fetch(PDO::FETCH_ASSOC);

        try {
            if ($existing) {
                $existingId = (int) $existing['id'];
                if ($rating === 0) {
                    $deleteStmt = $this->pdo->prepare("DELETE FROM qualification WHERE id = ?");
                    $deleteStmt->execute([$existingId]);
                } else {
                    $updateStmt = $this->pdo->prepare("UPDATE qualification SET value = ? WHERE id = ?");
                    $updateStmt->execute([$rating, $existingId]);
                }
            } else {
                if ($rating === 0) {
                    http_response_code(400);
                    echo json_encode(['status' => 'error', 'message' => 'No puedes eliminar una calificación que no existe']);
                    exit();
                }
                $insertStmt = $this->pdo->prepare(
                    "INSERT INTO qualification (id_buyer, id_catalog, value) VALUES (?, ?, ?)"
                );
                $insertStmt->execute([$userId, $idCatalog, $rating]);
            }
        } catch (\Throwable $th) {
            http_response_code(500);
            echo json_encode(['status' => 'error', 'message' => 'Error al guardar la calificación']);
            exit();
        }

        echo json_encode(['status' => 'success', 'message' => 'Calificación guardada correctamente']);
        exit();
    }
}
