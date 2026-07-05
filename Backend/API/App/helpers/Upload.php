<?php
namespace App\Helpers;

class Upload {
    private static string $uploadDir = __DIR__ . '/../../public/uploads/replacements/';
    private static array $allowedTypes = ['image/jpeg', 'image/png', 'image/jpg'];
    private static array $allowedExtensions = ['jpg', 'jpeg', 'png'];
    private static int $maxFileSize = 5 * 1024 * 1024;

    public static function uploadImage(array $file): array {
        if ($file['error'] !== UPLOAD_ERR_OK) {
            return ['success' => false, 'message' => 'Error al subir el archivo'];
        }

        if ($file['size'] > self::$maxFileSize) {
            return ['success' => false, 'message' => 'El archivo excede el tamaño máximo de 5MB'];
        }

        $finfo = finfo_open(FILEINFO_MIME_TYPE);
        $mime = finfo_file($finfo, $file['tmp_name']);
        finfo_close($finfo);

        if (!in_array($mime, self::$allowedTypes, true)) {
            return ['success' => false, 'message' => 'Formato no permitido. Solo JPG y PNG'];
        }

        $ext = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
        if (!in_array($ext, self::$allowedExtensions, true)) {
            return ['success' => false, 'message' => 'Extensión no permitida'];
        }

        if (!is_dir(self::$uploadDir)) {
            mkdir(self::$uploadDir, 0775, true);
        }

        $filename = uniqid('rep_', true) . '.' . $ext;
        $destination = self::$uploadDir . $filename;

        if (!move_uploaded_file($file['tmp_name'], $destination)) {
            return ['success' => false, 'message' => 'Error al mover el archivo al servidor'];
        }

        return [
            'success' => true,
            'path' => 'public/uploads/replacements/' . $filename,
        ];
    }

    public static function deleteImage(?string $relativePath): void {
        if (!$relativePath) return;
        $fullPath = __DIR__ . '/../../' . ltrim($relativePath, '/');
        if (file_exists($fullPath)) {
            unlink($fullPath);
        }
    }

    public static function getBaseUrl(): string {
        $protocol = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? 'https' : 'http';
        $host = $_SERVER['HTTP_HOST'] ?? 'localhost';
        return $protocol . '://' . $host . '/Proyecto_Luna_Avion/Backend/API/';
    }
}
