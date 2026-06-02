<?php
require_once __DIR__ . '/../controllers/UserController.php';
require_once __DIR__ . '/../controllers/RegisterController.php';
require_once __DIR__ . '/../controllers/Buyer/searchController.php';
require_once __DIR__ . '/../controllers/Buyer/homeController.php';

use App\Controllers\UserController;
use App\Controllers\RegisterController;
use App\Controllers\SearchController;
use App\Controllers\HomeController;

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

    default:
        http_response_code(404);
        echo json_encode(['status' => 'error', 'message' => 'Ruta no encontrada']);
        break;
}
