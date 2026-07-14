<?php
require_once __DIR__ . '/../helpers/Auth.php';

require_once __DIR__ . '/../controllers/UserController.php';
require_once __DIR__ . '/../controllers/RegisterController.php';
require_once __DIR__ . '/../controllers/Buyer/searchController.php';
require_once __DIR__ . '/../controllers/Buyer/homeController.php';
require_once __DIR__ . '/../controllers/Buyer/detailController.php';
require_once __DIR__ . '/../controllers/Buyer/filtersController.php';
require_once __DIR__ . '/../controllers/Buyer/buyerSettingsController.php';
require_once __DIR__ . '/../controllers/Buyer/ratingController.php';
require_once __DIR__ . '/../controllers/Buyer/commentController.php';
require_once __DIR__ . '/../controllers/Buyer/recommendationController.php';
require_once __DIR__ . '/../controllers/Dashboard/buyerDashboardController.php';
require_once __DIR__ . '/../controllers/Dashboard/businessmanDashboardController.php';
require_once __DIR__ . '/../controllers/Dashboard/adminDashboardController.php';
require_once __DIR__ . '/../controllers/Dashboard/businessmanCatalogController.php';
require_once __DIR__ . '/../controllers/Dashboard/businessmanSettingsController.php';
require_once __DIR__ . '/../controllers/Dashboard/adminSettingsController.php';
require_once __DIR__ . '/../controllers/Dashboard/businessmanReportsController.php';
require_once __DIR__ . '/../controllers/Dashboard/adminReportsController.php';
require_once __DIR__ . '/../controllers/Admin/AdminCatalogController.php';
require_once __DIR__ . '/../controllers/Admin/AdminUserController.php';
require_once __DIR__ . '/../controllers/Admin/AdminTradeController.php';
require_once __DIR__ . '/../controllers/Admin/AdminCompatibilityController.php';
require_once __DIR__ . '/../controllers/UpgradeToSellerController.php';
require_once __DIR__ . '/../controllers/RefreshController.php';
require_once __DIR__ . '/../controllers/PasswordResetController.php';
require_once __DIR__ . '/../controllers/Buyer/searchHistoryController.php';

use App\Helpers\Auth;

use App\Controllers\UserController;
use App\Controllers\RegisterController;
use App\Controllers\SearchController;
use App\Controllers\HomeController;
use App\Controllers\DetailController;
use App\Controllers\FiltersController;
use App\Controllers\RatingController;
use App\Controllers\CommentController;
use App\Controllers\RecommendationController;
use App\Controllers\BuyerSettingsController;
use App\Controllers\BuyerDashboardController;
use App\Controllers\BusinessmanDashboardController;
use App\Controllers\AdminDashboardController;
use App\Controllers\BusinessmanCatalogController;
use App\Controllers\BusinessmanSettingsController;
use App\Controllers\AdminSettingsController;
use App\Controllers\BusinessmanReportsController;
use App\Controllers\AdminReportsController;
use App\Controllers\AdminCatalogController;
use App\Controllers\AdminUserController;
use App\Controllers\AdminTradeController;
use App\Controllers\AdminCompatibilityController;
use App\Controllers\UpgradeToSellerController;
use App\Controllers\RefreshController;
use App\Controllers\PasswordResetController;
use App\Controllers\SearchHistoryController;

$requestMethod = $_SERVER['REQUEST_METHOD'];
$route = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$route = rtrim($route, '/');

$action = $_GET['url'] ?? '';

Auth::init($pdo);

switch (true) {
    case $action === 'logout' && $requestMethod === 'POST':
        $input = json_decode(file_get_contents('php://input'), true);
        Auth::revokeToken(Auth::getTokenFromRequest());
        if (!empty($input['refresh_token'])) {
            Auth::revokeRefreshToken($input['refresh_token']);
        }
        echo json_encode(['status' => 'success', 'message' => 'Sesión cerrada correctamente']);
        break;

    case ($action === 'login' || $route === '/login') && $requestMethod === 'POST':
        (new UserController($pdo))->login();
        break;

    case ($action === 'register' || $route === '/register') && $requestMethod === 'POST':
        (new RegisterController($pdo))->register();
        break;

    case $action === 'delete_account' && $requestMethod === 'POST':
        (new UserController($pdo))->deleteAccount();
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

    case $action === 'add_rating' && $requestMethod === 'POST':
        (new RatingController($pdo))->addRating();
        break;

    case $action === 'add_comment' && $requestMethod === 'POST':
        (new CommentController($pdo))->addComment();
        break;

    case $action === 'edit_comment' && $requestMethod === 'POST':
        (new CommentController($pdo))->editComment();
        break;

    case $action === 'delete_comment' && $requestMethod === 'POST':
        (new CommentController($pdo))->deleteComment();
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

    case $action === 'admin_catalog':
        (new AdminCatalogController($pdo))->handle();
        break;

    case $action === 'admin_users':
        (new AdminUserController($pdo))->handle();
        break;

    case $action === 'admin_trades':
        (new AdminTradeController($pdo))->handle();
        break;

    case $action === 'admin_compatibility':
        (new AdminCompatibilityController($pdo))->handle();
        break;

    case $action === 'trades_map' && $requestMethod === 'GET':
        $stmt = $pdo->query(
            "SELECT t.id, t.name, t.address, t.phone, t.latitude, t.longitude
             FROM trade t
             WHERE t.latitude IS NOT NULL AND t.longitude IS NOT NULL
             ORDER BY t.name ASC"
        );
        echo json_encode(['status' => 'success', 'data' => $stmt->fetchAll(PDO::FETCH_ASSOC)]);
        break;

    case $action === 'upgrade_to_seller' && $requestMethod === 'POST':
        (new UpgradeToSellerController($pdo))->upgrade();
        break;

    case $action === 'refresh' && $requestMethod === 'POST':
        (new RefreshController($pdo))->refresh();
        break;

    case $action === 'search_history':
        (new SearchHistoryController($pdo))->handle();
        break;

    case $action === 'search_history_clear' && $requestMethod === 'DELETE':
        (new SearchHistoryController($pdo))->clear();
        break;

    case $action === 'recommend' && $requestMethod === 'GET':
        if (isset($_GET['action']) && $_GET['action'] === 'related') {
            (new RecommendationController($pdo))->related();
        } else {
            (new RecommendationController($pdo))->recommend();
        }
        break;

    case $action === 'request_reset' && $requestMethod === 'POST':
        (new PasswordResetController($pdo))->requestReset();
        break;

    case $action === 'send_reset_code' && $requestMethod === 'POST':
        (new PasswordResetController($pdo))->sendCode();
        break;

    case $action === 'verify_reset_code' && $requestMethod === 'POST':
        (new PasswordResetController($pdo))->verifyCode();
        break;

    case $action === 'reset_password' && $requestMethod === 'POST':
        (new PasswordResetController($pdo))->resetPassword();
        break;

    default:
        http_response_code(404);
        echo json_encode(['status' => 'error', 'message' => 'Ruta no encontrada']);
        break;
}
