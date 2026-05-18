<?php

$host = '127.0.0.1';
$dbname = 'autopart_pro';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    $pdo->exec("CREATE DATABASE IF NOT EXISTS `$dbname` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");
    $pdo->exec("USE `$dbname`");

    // echo "conectado";

    //variables para pruebsa del login
    $testEmail = 'admin@example.com';
    $testPassword = password_hash('password123', PASSWORD_DEFAULT);

    $queries = [
        "CREATE TABLE IF NOT EXISTS trade (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            address VARCHAR(255),
            id_fiscal VARCHAR(100)
        ) ENGINE=InnoDB;",

        "CREATE TABLE IF NOT EXISTS buyer (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            lastname VARCHAR(100) NOT NULL,
            ci VARCHAR(50),
            phone VARCHAR(50),
            address VARCHAR(255),
            email VARCHAR(100) NOT NULL UNIQUE,
            password VARCHAR(255) NOT NULL
        ) ENGINE=InnoDB;",

        "CREATE TABLE IF NOT EXISTS model (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            description TEXT
        ) ENGINE=InnoDB;",

        "CREATE TABLE IF NOT EXISTS brand (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            description TEXT
        ) ENGINE=InnoDB;",

        "CREATE TABLE IF NOT EXISTS Function_tec (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            description TEXT
        ) ENGINE=InnoDB;",

        "CREATE TABLE IF NOT EXISTS Criticality (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            description TEXT
        ) ENGINE=InnoDB;",

        "CREATE TABLE IF NOT EXISTS mechanic (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            lastname VARCHAR(100) NOT NULL,
            ci VARCHAR(50),
            phone VARCHAR(50),
            address VARCHAR(255),
            id_function_tec INT,
            FOREIGN KEY (id_function_tec) REFERENCES Function_tec(id) ON DELETE SET NULL
        ) ENGINE=InnoDB;",

        "CREATE TABLE IF NOT EXISTS businessman (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            lastname VARCHAR(100) NOT NULL,
            ci VARCHAR(50),
            id_trade INT,
            phone VARCHAR(50),
            id_buyer INT,
            FOREIGN KEY (id_trade) REFERENCES trade(id) ON DELETE SET NULL,
            FOREIGN KEY (id_buyer) REFERENCES buyer(id) ON DELETE SET NULL
        ) ENGINE=InnoDB;",

        "CREATE TABLE IF NOT EXISTS vehicle (
            id INT AUTO_INCREMENT PRIMARY KEY,
            id_model INT,
            id_brand INT,
            year INT,
            id_buyer INT,
            FOREIGN KEY (id_model) REFERENCES model(id) ON DELETE CASCADE,
            FOREIGN KEY (id_brand) REFERENCES brand(id) ON DELETE CASCADE,
            FOREIGN KEY (id_buyer) REFERENCES buyer(id) ON DELETE CASCADE
        ) ENGINE=InnoDB;",

        "CREATE TABLE IF NOT EXISTS replacement (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(150) NOT NULL,
            id_function_tec INT,
            id_brand INT,
            id_criticality INT,
            description TEXT,
            FOREIGN KEY (id_function_tec) REFERENCES Function_tec(id) ON DELETE SET NULL,
            FOREIGN KEY (id_brand) REFERENCES brand(id) ON DELETE SET NULL,
            FOREIGN KEY (id_criticality) REFERENCES Criticality(id) ON DELETE SET NULL
        ) ENGINE=InnoDB;",

        "CREATE TABLE IF NOT EXISTS compatibility (
            id INT AUTO_INCREMENT PRIMARY KEY,
            id_replacement INT,
            id_model INT,
            start_year INT,
            end_year INT,
            FOREIGN KEY (id_replacement) REFERENCES replacement(id) ON DELETE CASCADE,
            FOREIGN KEY (id_model) REFERENCES model(id) ON DELETE CASCADE
        ) ENGINE=InnoDB;",

        "CREATE TABLE IF NOT EXISTS catalog (
            id INT AUTO_INCREMENT PRIMARY KEY,
            id_businessman INT,
            id_replacement INT,
            price DECIMAL(10, 2) NOT NULL,
            last_update DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            FOREIGN KEY (id_businessman) REFERENCES businessman(id) ON DELETE CASCADE,
            FOREIGN KEY (id_replacement) REFERENCES replacement(id) ON DELETE CASCADE
        ) ENGINE=InnoDB;",

        "CREATE TABLE IF NOT EXISTS advice (
            id INT AUTO_INCREMENT PRIMARY KEY,
            id_buyer INT,
            id_mechanic INT,
            message TEXT,
            date DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (id_buyer) REFERENCES buyer(id) ON DELETE CASCADE,
            FOREIGN KEY (id_mechanic) REFERENCES mechanic(id) ON DELETE CASCADE
        ) ENGINE=InnoDB;",

        "CREATE TABLE IF NOT EXISTS qualification (
            id INT AUTO_INCREMENT PRIMARY KEY,
            id_buyer INT,
            id_catalog INT,
            value INT CHECK (value >= 1 AND value <= 5),
            date DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (id_buyer) REFERENCES buyer(id) ON DELETE CASCADE,
            FOREIGN KEY (id_catalog) REFERENCES catalog(id) ON DELETE CASCADE
        ) ENGINE=InnoDB;",

        "CREATE TABLE IF NOT EXISTS comment (
            id INT AUTO_INCREMENT PRIMARY KEY,
            id_buyer INT,
            message TEXT NOT NULL,
            id_catalog INT,
            date DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (id_buyer) REFERENCES buyer(id) ON DELETE CASCADE,
            FOREIGN KEY (id_catalog) REFERENCES catalog(id) ON DELETE CASCADE
        ) ENGINE=InnoDB;",

        // Insertamos comprador de prueba con contraseña hasheada (password: "password123")
        // "INSERT INTO buyer VALUES (1, 'Admin', 'User', '12345678', '555-1234', '123 Main St', '$testEmail', '$testPassword');"
    ];

    foreach ($queries as $query) {
        $pdo->exec($query);
    }


} catch (PDOException $e) {
    die("Error en la migración: " . $e->getMessage());
}

?>