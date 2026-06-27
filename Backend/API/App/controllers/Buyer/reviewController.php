<?php
namespace App\Controllers;

use App\Helpers\Auth;
use PDO;

class ReviewController {
    private PDO $pdo;

    public function __construct(PDO $pdo) {
        $this->pdo = $pdo;
    }

    public function addReview(): void {
        $session = Auth::requireAuth();
        $idUser  = (int) $session['user_id'];

        $input = json_decode(file_get_contents('php://input'), true);

        $idReplacement = (int) ($input['id_replacement'] ?? 0);
        $rating        = (int) ($input['rating'] ?? 0);
        $comment       = trim($input['comment'] ?? '');

        if ($idReplacement <= 0) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'ID de repuesto requerido']);
            exit();
        }

        if ($rating < 1 || $rating > 5) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'La calificación debe estar entre 1 y 5']);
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
            $this->pdo->beginTransaction();

            $checkQual = $this->pdo->prepare(
                "SELECT id FROM qualification WHERE id_buyer = ? AND id_catalog = ?"
            );
            $checkQual->execute([$idUser, $idCatalog]);
            $existingQual = $checkQual->fetch(PDO::FETCH_ASSOC);

            if ($existingQual) {
                $updateQual = $this->pdo->prepare("UPDATE qualification SET value = ? WHERE id = ?");
                $updateQual->execute([$rating, (int) $existingQual['id']]);
            } else {
                $insertQual = $this->pdo->prepare(
                    "INSERT INTO qualification (id_buyer, id_catalog, value) VALUES (?, ?, ?)"
                );
                $insertQual->execute([$idUser, $idCatalog, $rating]);
            }

            if (!empty($comment)) {
                $checkCom = $this->pdo->prepare(
                    "SELECT id FROM comment WHERE id_buyer = ? AND id_catalog = ?"
                );
                $checkCom->execute([$idUser, $idCatalog]);
                $existingCom = $checkCom->fetch(PDO::FETCH_ASSOC);

                if ($existingCom) {
                    $updateCom = $this->pdo->prepare("UPDATE comment SET message = ? WHERE id = ?");
                    $updateCom->execute([$comment, (int) $existingCom['id']]);
                } else {
                    $insertCom = $this->pdo->prepare(
                        "INSERT INTO comment (id_buyer, id_catalog, message) VALUES (?, ?, ?)"
                    );
                    $insertCom->execute([$idUser, $idCatalog, $comment]);
                }
            }

            $this->pdo->commit();
        } catch (\Throwable $th) {
            $this->pdo->rollBack();
            http_response_code(500);
            echo json_encode(['status' => 'error', 'message' => 'Error al guardar la reseña']);
            exit();
        }

        echo json_encode(['status' => 'success', 'message' => 'Reseña publicada correctamente']);
        exit();
    }
}
