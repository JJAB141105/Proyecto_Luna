<?php
namespace App\Controllers;

use App\Helpers\Auth;
use PDO;

class CommentController {
    private PDO $pdo;

    public function __construct(PDO $pdo) {
        $this->pdo = $pdo;
    }

    public function addComment(): void {
        $session = Auth::requireAuth();
        $userId  = (int) $session['user_id'];

        $input = json_decode(file_get_contents('php://input'), true);

        $idReplacement = (int) ($input['id_replacement'] ?? 0);
        $message       = trim($input['message'] ?? '');

        if ($idReplacement <= 0) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'ID de repuesto requerido']);
            exit();
        }

        if ($message === '') {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'El comentario no puede estar vacío']);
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

        try {
            $insertStmt = $this->pdo->prepare(
                "INSERT INTO comment (id_buyer, id_catalog, message) VALUES (?, ?, ?)"
            );
            $insertStmt->execute([$userId, $idCatalog, $message]);
        } catch (\Throwable $th) {
            http_response_code(500);
            echo json_encode(['status' => 'error', 'message' => 'Error al guardar el comentario']);
            exit();
        }

        echo json_encode(['status' => 'success', 'message' => 'Comentario publicado correctamente']);
        exit();
    }

    public function editComment(): void {
        $session = Auth::requireAuth();
        $userId  = (int) $session['user_id'];

        $input = json_decode(file_get_contents('php://input'), true);

        $commentId = (int) ($input['id'] ?? 0);
        $message   = trim($input['message'] ?? '');

        if ($commentId <= 0) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'ID de comentario requerido']);
            exit();
        }

        if ($message === '') {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'El comentario no puede estar vacío']);
            exit();
        }

        $checkStmt = $this->pdo->prepare("SELECT id_buyer FROM comment WHERE id = ?");
        $checkStmt->execute([$commentId]);
        $comment = $checkStmt->fetch(PDO::FETCH_ASSOC);

        if (!$comment) {
            http_response_code(404);
            echo json_encode(['status' => 'error', 'message' => 'Comentario no encontrado']);
            exit();
        }

        if ((int) $comment['id_buyer'] !== $userId) {
            http_response_code(403);
            echo json_encode(['status' => 'error', 'message' => 'No puedes editar un comentario que no te pertenece']);
            exit();
        }

        try {
            $updateStmt = $this->pdo->prepare("UPDATE comment SET message = ? WHERE id = ?");
            $updateStmt->execute([$message, $commentId]);
        } catch (\Throwable $th) {
            http_response_code(500);
            echo json_encode(['status' => 'error', 'message' => 'Error al editar el comentario']);
            exit();
        }

        echo json_encode(['status' => 'success', 'message' => 'Comentario editado correctamente']);
        exit();
    }

    public function deleteComment(): void {
        $session = Auth::requireAuth();
        $userId  = (int) $session['user_id'];

        $input = json_decode(file_get_contents('php://input'), true);

        $commentId = (int) ($input['id'] ?? 0);

        if ($commentId <= 0) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'ID de comentario requerido']);
            exit();
        }

        $checkStmt = $this->pdo->prepare("SELECT id_buyer FROM comment WHERE id = ?");
        $checkStmt->execute([$commentId]);
        $comment = $checkStmt->fetch(PDO::FETCH_ASSOC);

        if (!$comment) {
            http_response_code(404);
            echo json_encode(['status' => 'error', 'message' => 'Comentario no encontrado']);
            exit();
        }

        if ((int) $comment['id_buyer'] !== $userId) {
            http_response_code(403);
            echo json_encode(['status' => 'error', 'message' => 'No puedes eliminar un comentario que no te pertenece']);
            exit();
        }

        try {
            $deleteStmt = $this->pdo->prepare("DELETE FROM comment WHERE id = ?");
            $deleteStmt->execute([$commentId]);
        } catch (\Throwable $th) {
            http_response_code(500);
            echo json_encode(['status' => 'error', 'message' => 'Error al eliminar el comentario']);
            exit();
        }

        echo json_encode(['status' => 'success', 'message' => 'Comentario eliminado correctamente']);
        exit();
    }
}
