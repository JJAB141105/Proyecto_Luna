<?php 
include_once __DIR__ . '../../../config/conexion.php';

// CORS headers
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");
header("Content-Type: application/json; charset=UTF-8");

// Handle preflight OPTIONS request
if (isset($_SERVER['REQUEST_METHOD']) && $_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

if (!isset($_POST['email']) || !isset($_POST['password'])) {
    echo json_encode(['status' => 'error', 'message' => 'Datos incompletos']);
    exit();
}

$email = $_POST['email'];
$password = $_POST['password'];

// tipos de usuarios: buyer, businessman, admin, mechanic

try {
    $sql = "SELECT id, email, password FROM buyer WHERE email = ?";
    $gsent = $pdo->prepare($sql);
    $gsent->execute([$email]);
    $buyer = $gsent->fetch(PDO::FETCH_ASSOC);
} catch (PDOException $e) {
    echo json_encode(['status' => 'error', 'message' => 'Error en la base de datos']);
    exit();
}

if (!$buyer) {
    echo json_encode(['status' => 'error', 'message' => 'No existe el usuario']);
    exit();
}

// Validar contraseña
if (!password_verify($password, $buyer['password'])) {
    echo json_encode(['status' => 'error', 'message' => 'Contraseña incorrecta']);
    exit();
}

// Verificar si es admin
try {
    $sql_admin = "SELECT id FROM admin WHERE id_buyer = ?";
    $gsent_admin = $pdo->prepare($sql_admin);
    $gsent_admin->execute([$buyer['id']]);
    $admin = $gsent_admin->fetch(PDO::FETCH_ASSOC);
} catch (PDOException $e) {
    echo json_encode(['status' => 'error', 'message' => 'Error en la base de datos']);
    exit();
}

if ($admin) {
    echo json_encode([
        'status' => 'success',
        'message' => 'Login exitoso',
        'user_type' => 'admin',
        'user_id' => $admin['id'],
        'redirect_url' => 'admin_dashboard.jsx'
    ]);
    exit();
}

// Verificar si es businessman
try {
    $sql_businessman = "SELECT id FROM businessman WHERE id_buyer = ?";
    $gsent_businessman = $pdo->prepare($sql_businessman);
    $gsent_businessman->execute([$buyer['id']]);
    $businessman = $gsent_businessman->fetch(PDO::FETCH_ASSOC);
} catch (PDOException $e) {
    echo json_encode(['status' => 'error', 'message' => 'Error en la base de datos']);
    exit();
}

if ($businessman) {
    echo json_encode([
        'status' => 'success',
        'message' => 'Login exitoso',
        'user_type' => 'businessman',
        'user_id' => $businessman['id'],
        'redirect_url' => 'businessman_dashboard.jsx'
    ]);
    exit();
}

// Verificar si es mechanic
try {
    $sql_mechanic = "SELECT id FROM mechanic WHERE id_buyer = ?";
    $gsent_mechanic = $pdo->prepare($sql_mechanic);
    $gsent_mechanic->execute([$buyer['id']]);
    $mechanic = $gsent_mechanic->fetch(PDO::FETCH_ASSOC);
} catch (PDOException $e) {
    echo json_encode(['status' => 'error', 'message' => 'Error en la base de datos']);
    exit();
}

if ($mechanic) {
    echo json_encode([
        'status' => 'success',
        'message' => 'Login exitoso',
        'user_type' => 'mechanic',
        'user_id' => $mechanic['id'],
        'redirect_url' => 'mechanic_dashboard.jsx'
    ]);
    exit();
}

// Si es buyer
echo json_encode([
    'status' => 'success',
    'message' => 'Login exitoso',
    'user_type' => 'buyer',
    'user_id' => $buyer['id'],
    'redirect_url' => 'buyer_dashboard.jsx'
]);
exit();

$pdo = null;
$gsent = null;
$gsent_businessman = null;