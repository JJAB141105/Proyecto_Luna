<?php
require_once __DIR__ . '/../controllers/UserController.php';
require_once __DIR__ . '/../controllers/RegisterController.php';
require_once __DIR__ . '/../controllers/Buyer/searchController.php';
require_once __DIR__ . '/../controllers/Buyer/homeController.php';
require_once __DIR__ . '/../controllers/Buyer/detailController.php';
require_once __DIR__ . '/../controllers/Buyer/filtersController.php';
require_once __DIR__ . '/../controllers/Buyer/buyerSettingsController.php';
require_once __DIR__ . '/../controllers/Dashboard/buyerDashboardController.php';
require_once __DIR__ . '/../controllers/Dashboard/businessmanDashboardController.php';
require_once __DIR__ . '/../controllers/Dashboard/adminDashboardController.php';
require_once __DIR__ . '/../controllers/Dashboard/businessmanCatalogController.php';
require_once __DIR__ . '/../controllers/Dashboard/businessmanSettingsController.php';
require_once __DIR__ . '/../controllers/Dashboard/adminSettingsController.php';
require_once __DIR__ . '/../controllers/Dashboard/businessmanReportsController.php';
require_once __DIR__ . '/../controllers/Dashboard/adminReportsController.php';

use App\Controllers\UserController;
use App\Controllers\RegisterController;
use App\Controllers\SearchController;
use App\Controllers\HomeController;
use App\Controllers\DetailController;
use App\Controllers\FiltersController;
use App\Controllers\BuyerSettingsController;
use App\Controllers\BuyerDashboardController;
use App\Controllers\BusinessmanDashboardController;
use App\Controllers\AdminDashboardController;
use App\Controllers\BusinessmanCatalogController;
use App\Controllers\BusinessmanSettingsController;
use App\Controllers\AdminSettingsController;
use App\Controllers\BusinessmanReportsController;
use App\Controllers\AdminReportsController;

$requestMethod = $_SERVER['REQUEST_METHOD'];
$route = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$route = rtrim($route, '/');

$action = $_GET['url'] ?? '';

switch (true) {
    case ($action === 'login' || $route === '/login') && $requestMethod === 'POST':
        (new UserController($pdo))->login();
        break;

    case ($action === 'register' || $route === '/register') && $requestMethod === 'POST':
        (new RegisterController($pdo))->register();
        break;

    case ($action === 'home' || $route === '/home') && $requestMethod === 'GET':
        (new HomeController($pdo))->home();
        break;
        
    case ($action === 'search' || $route === '/search') && $requestMethod === 'GET':
        (new SearchController($pdo))->search();
        break;

    case $action === 'detail' && $requestMethod === 'GET':
        $id = $_GET['id'] ?? null;
        if ($id) {
            (new DetailController($pdo))->detail((int) $id);
        } else {
            http_response_code(400);
            echo json_encode(['status' => 'error', 'message' => 'ID de repuesto requerido']);
        }
        break;

    case $action === 'filters' && $requestMethod === 'GET':
        (new FiltersController($pdo))->getFilters();
        break;

    case $action === 'dashboard_buyer' && $requestMethod === 'GET':
        (new BuyerDashboardController($pdo))->index();
        break;

    case $action === 'buyer_settings':
        (new BuyerSettingsController($pdo))->handle();
        break;

    case $action === 'dashboard_businessman':
        (new BusinessmanDashboardController($pdo))->handle();
        break;

    case $action === 'businessman_catalog':
        (new BusinessmanCatalogController($pdo))->handle();
        break;

    case $action === 'businessman_settings':
        (new BusinessmanSettingsController($pdo))->handle();
        break;

    case $action === 'dashboard_admin' && $requestMethod === 'GET':
        (new AdminDashboardController($pdo))->index();
        break;

    case $action === 'admin_settings':
        (new AdminSettingsController($pdo))->handle();
        break;

    case $action === 'businessman_reports':
        (new BusinessmanReportsController($pdo))->handle();
        break;

    case $action === 'admin_reports' && $requestMethod === 'GET':
        (new AdminReportsController($pdo))->index();
        break;

    default:
        http_response_code(404);
        echo json_encode(['status' => 'error', 'message' => 'Ruta no encontrada']);
        break;
}
