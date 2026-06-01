<?php
namespace App\Controllers;

use PDO;
// use PDOException;

class BuyerController {
    private PDO $pdo;

    public function __construct(PDO $pdo) {
        $this->pdo = $pdo;
    }

}