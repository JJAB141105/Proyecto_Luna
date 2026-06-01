<?php
require_once __DIR__ . '/../controllers/UserController.php';
require_once __DIR__ . '/../controllers/RegisterController.php';

use App\Controllers\UserController;
use App\Controllers\RegisterController;

$requestMethod = $_SERVER['REQUEST_METHOD'];
$route = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$route = rtrim($route, '/');

$action = $_GET['url'] ?? '';

$userController = new UserController($pdo);

switch (true) {
    case ($action === 'login' || $route === '/login') && $requestMethod === 'POST':
        $userController->login();
        break;

    case ($action === 'register' || $route === '/register') && $requestMethod === 'POST':
        (new RegisterController($pdo))->register();
        break;

    default:
        http_response_code(404);
        echo json_encode(['status' => 'error', 'message' => 'Ruta no encontrada']);
        break;
}
