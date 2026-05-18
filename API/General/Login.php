<?php 
include_once __DIR__ . '/../database/conexion.php';

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

if (!isset($_POST['email']) || !isset($_POST['password'])) {
    echo json_encode(['status' => 'error', 'message' => 'Datos incompletos']);
    exit();
}

$email = $_POST['email'];
$password = $_POST['password'];

try {
    $sql = "SELECT id, email, password FROM buyer WHERE email = ?";
    $gsent = $pdo->prepare($sql);
    $gsent->execute([$email]);
    $resultado = $gsent->fetch(PDO::FETCH_ASSOC);

} catch (PDOException $e) {
    echo json_encode(['status' => 'error', 'message' => 'Error en la base de datos']);
    exit();
}

if (!$resultado) {
    echo json_encode(['status' => 'error', 'message' => 'No existe el usuario']);
    exit();
}

if (password_verify($password, $resultado['password'])) {
    session_start();
    $_SESSION['user_id'] = $resultado['id'];
    $_SESSION['user_email'] = $resultado['email'];

    echo json_encode(['status' => 'success', 'message' => 'Login exitoso', 'role' => 'buyer', 'redirect' => '../Buyer/BuyerHome.php']);

} else {
    echo json_encode(['status' => 'error', 'message' => 'Contraseña incorrecta']);
}

$pdo = null;
$gsent = null;
