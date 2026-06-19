<?php
namespace App\Controllers;

use PDO;

class BuyerDashboardController {
    private PDO $pdo;

    public function __construct(PDO $pdo) {
        $this->pdo = $pdo;
    }

    public function index(): void {
        $buyerId = (int) ($_GET['user_id'] ?? 0);

        if ($buyerId <= 0) {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'ID de comprador requerido']);
            exit();
        }

        $profileStmt = $this->pdo->prepare(
            "SELECT id, name, lastname, email, phone, address FROM buyer WHERE id = ?"
        );
        $profileStmt->execute([$buyerId]);
        $profile = $profileStmt->fetch(PDO::FETCH_ASSOC);

        if (!$profile) {
            http_response_code(404);
            echo json_encode(['status' => 'error', 'message' => 'Comprador no encontrado']);
            exit();
        }

        $vehiclesStmt = $this->pdo->prepare(
            "SELECT v.id, v.plate, v.year, m.name AS model, br.name AS brand
             FROM vehicle v
             JOIN model m ON v.id_model = m.id
             JOIN brand br ON m.id_brand = br.id
             WHERE v.id_buyer = ?
             ORDER BY v.year DESC"
        );
        $vehiclesStmt->execute([$buyerId]);
        $vehicles = $vehiclesStmt->fetchAll(PDO::FETCH_ASSOC);

        $ratingsStmt = $this->pdo->prepare(
            "SELECT q.id, q.value, q.last_update, r.name AS replacement_name, r.id AS replacement_id
             FROM qualification q
             JOIN catalog c ON q.id_catalog = c.id
             JOIN replacement r ON c.id_replacement = r.id
             WHERE q.id_buyer = ?
             ORDER BY q.last_update DESC
             LIMIT 10"
        );
        $ratingsStmt->execute([$buyerId]);
        $ratings = $ratingsStmt->fetchAll(PDO::FETCH_ASSOC);

        $commentsStmt = $this->pdo->prepare(
            "SELECT cm.id, cm.message, cm.last_update, r.name AS replacement_name, r.id AS replacement_id
             FROM comment cm
             JOIN catalog c ON cm.id_catalog = c.id
             JOIN replacement r ON c.id_replacement = r.id
             WHERE cm.id_buyer = ?
             ORDER BY cm.last_update DESC
             LIMIT 10"
        );
        $commentsStmt->execute([$buyerId]);
        $comments = $commentsStmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode([
            'status' => 'success',
            'data'   => [
                'profile' => [
                    'id'       => (int) $profile['id'],
                    'name'     => trim($profile['name'] . ' ' . $profile['lastname']),
                    'email'    => $profile['email'],
                    'phone'    => $profile['phone'],
                    'address'  => $profile['address'],
                ],
                'stats' => [
                    'vehicles'   => count($vehicles),
                    'ratings'    => count($ratings),
                    'comments'   => count($comments),
                ],
                'vehicles' => array_map(fn($v) => [
                    'id'    => (int) $v['id'],
                    'plate' => $v['plate'],
                    'year'  => (int) $v['year'],
                    'model' => $v['model'],
                    'brand' => $v['brand'],
                ], $vehicles),
                'ratings' => array_map(fn($r) => [
                    'id'               => (int) $r['id'],
                    'value'            => (int) $r['value'],
                    'replacement_name' => $r['replacement_name'],
                    'replacement_id'   => (int) $r['replacement_id'],
                    'date'             => $r['last_update'],
                ], $ratings),
                'comments' => array_map(fn($c) => [
                    'id'               => (int) $c['id'],
                    'message'          => $c['message'],
                    'replacement_name' => $c['replacement_name'],
                    'replacement_id'   => (int) $c['replacement_id'],
                    'date'             => $c['last_update'],
                ], $comments),
            ],
        ]);
        exit();
    }
}
