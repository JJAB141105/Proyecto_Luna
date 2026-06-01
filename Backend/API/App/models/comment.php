<?php
namespace App\Models;

use PDO;

class Comment {
    private PDO $conn;

    public function __construct(PDO $pdo)
    {
        $this->conn = $pdo;
    }

    // Método para obtener todos los comentarios
    public function getAllComments() {
        $query = "SELECT * FROM comment";
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    // Método para obtener un comentario por ID
    public function getCommentById(int $id) {
        $query = "SELECT * FROM comment WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([$id]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }

    // Método para crear un nuevo comentario
    public function createComment(int $id_buyer, string $message, int $id_catalog) {
        $query = "INSERT INTO comment (id_buyer, message, id_catalog) VALUES (?, ?, ?)";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([$id_buyer, $message, $id_catalog]);
    }

    // Método para actualizar un comentario existente
    public function updateComment(int $id, int $id_buyer, string $message, int $id_catalog) {
        $query = "UPDATE comment SET id_buyer = ?, message = ?, id_catalog = ? WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([$id_buyer, $message, $id_catalog, $id]);
    }

    // Metodo para eliminar un comentario
    public function deleteComment(int $id) {
        $query = "DELETE FROM comment WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([$id]);
    }
}