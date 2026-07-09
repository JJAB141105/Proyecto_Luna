<?php
// 0. Zona horaria unificada para todo el backend
date_default_timezone_set('America/Caracas');

// 1. Permitir que React (Vite) acceda a la API sin bloqueos de CORS
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Content-Type: application/json; charset=UTF-8");

// Si es una petición de tipo OPTIONS (preflight), responder con 200 y salir
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

// 2. Cargar la conexión y el enrutador principal
require_once __DIR__ . '/config/conexion.php'; 
require_once __DIR__ . '/App/routers/rutas.php';