<?php
namespace App\Controllers;

use App\Models\Brand;
use App\Models\Function_tec;
use PDO;

require_once __DIR__ . '/../../models/brand.php';
require_once __DIR__ . '/../../models/function_tec.php';

class FiltersController {
    private PDO $pdo;

    public function __construct(PDO $pdo) {
        $this->pdo = $pdo;
    }

    public function getFilters(): void {
        $brandModel = new Brand($this->pdo);
        $functionModel = new Function_tec($this->pdo);

        $brands = $brandModel->getAllBrands();
        $categories = $functionModel->getAllFunctions();

        echo json_encode([
            'status' => 'success',
            'data'   => [
                'brands' => array_map(function ($b) {
                    return [
                        'id'   => (int) $b['id'],
                        'name' => $b['name'],
                    ];
                }, $brands),
                'categories' => array_map(function ($c) {
                    return [
                        'id'   => (int) $c['id'],
                        'name' => $c['name'],
                    ];
                }, $categories),
            ],
        ]);
        exit();
    }
}
