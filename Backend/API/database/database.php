<?php

include_once __DIR__ . '/../config/conexion.php';

$queries = [
    "CREATE TABLE IF NOT EXISTS trade (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        address VARCHAR(255),
        id_fiscal VARCHAR(100)
    ) ENGINE=InnoDB;",

    // Ensure phone and description columns exist on trade (safe for re-runs)
    "ALTER TABLE trade ADD COLUMN IF NOT EXISTS phone VARCHAR(50) AFTER id_fiscal",
    "ALTER TABLE trade ADD COLUMN IF NOT EXISTS description TEXT AFTER phone",

    "CREATE TABLE IF NOT EXISTS buyer (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        lastname VARCHAR(100) NOT NULL,
        ci VARCHAR(50),
        phone VARCHAR(50),
        address VARCHAR(255),
        email VARCHAR(100) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB;",

    "CREATE TABLE IF NOT EXISTS brand (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        description TEXT
    ) ENGINE=InnoDB;",

    "CREATE TABLE IF NOT EXISTS model (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        description TEXT,
        id_brand INT,
        FOREIGN KEY (id_brand) REFERENCES brand(id) ON DELETE SET NULL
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

    "CREATE TABLE IF NOT EXISTS businessman (
        id INT AUTO_INCREMENT PRIMARY KEY,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        id_buyer INT,
        id_trade INT,
        FOREIGN KEY (id_trade) REFERENCES trade(id) ON DELETE SET NULL,
        FOREIGN KEY (id_buyer) REFERENCES buyer(id) ON DELETE SET NULL
    ) ENGINE=InnoDB;",

    "CREATE TABLE IF NOT EXISTS admin (
        id INT AUTO_INCREMENT PRIMARY KEY,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        id_buyer INT,
        FOREIGN KEY (id_buyer) REFERENCES buyer(id) ON DELETE CASCADE
    ) ENGINE=InnoDB;",

    "CREATE TABLE IF NOT EXISTS vehicle (
        id INT AUTO_INCREMENT PRIMARY KEY,
        plate VARCHAR(20) NOT NULL,
        year INT,
        id_model INT,
        id_buyer INT,
        FOREIGN KEY (id_model) REFERENCES model(id) ON DELETE CASCADE,
        FOREIGN KEY (id_buyer) REFERENCES buyer(id) ON DELETE CASCADE
    ) ENGINE=InnoDB;",

    "CREATE TABLE IF NOT EXISTS replacement (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(150) NOT NULL,
        id_function_tec INT,
        id_brand INT,
        id_criticality INT,
        description TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        last_update DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (id_function_tec) REFERENCES Function_tec(id) ON DELETE SET NULL,
        FOREIGN KEY (id_brand) REFERENCES brand(id) ON DELETE SET NULL,
        FOREIGN KEY (id_criticality) REFERENCES Criticality(id) ON DELETE SET NULL
    ) ENGINE=InnoDB;",

    "CREATE TABLE IF NOT EXISTS compatibility (
        id INT AUTO_INCREMENT PRIMARY KEY,
        start_year INT,
        end_year INT,
        id_replacement INT,
        id_model INT,
        FOREIGN KEY (id_replacement) REFERENCES replacement(id) ON DELETE CASCADE,
        FOREIGN KEY (id_model) REFERENCES model(id) ON DELETE CASCADE
    ) ENGINE=InnoDB;",

    "CREATE TABLE IF NOT EXISTS catalog (
        id INT AUTO_INCREMENT PRIMARY KEY,
        price DECIMAL(10, 2) NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        last_update DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        image_url VARCHAR(255),
        id_businessman INT,
        id_replacement INT,
        FOREIGN KEY (id_businessman) REFERENCES businessman(id) ON DELETE CASCADE,
        FOREIGN KEY (id_replacement) REFERENCES replacement(id) ON DELETE CASCADE
    ) ENGINE=InnoDB;",

    "CREATE TABLE IF NOT EXISTS qualification (
        id INT AUTO_INCREMENT PRIMARY KEY,
        value INT CHECK (value >= 1 AND value <= 5),
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        last_update DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        id_buyer INT,
        id_catalog INT,
        FOREIGN KEY (id_buyer) REFERENCES buyer(id) ON DELETE CASCADE,
        FOREIGN KEY (id_catalog) REFERENCES catalog(id) ON DELETE CASCADE
    ) ENGINE=InnoDB;",

    "CREATE TABLE IF NOT EXISTS comment (
        id INT AUTO_INCREMENT PRIMARY KEY,
        message TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        last_update DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        id_buyer INT,
        id_catalog INT,
        FOREIGN KEY (id_buyer) REFERENCES buyer(id) ON DELETE CASCADE,
        FOREIGN KEY (id_catalog) REFERENCES catalog(id) ON DELETE CASCADE
    ) ENGINE=InnoDB;",

    "CREATE TABLE IF NOT EXISTS sessions (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        user_type VARCHAR(20) NOT NULL,
        token VARCHAR(128) NOT NULL UNIQUE,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        expires_at DATETIME NOT NULL,
        INDEX idx_token (token)
    ) ENGINE=InnoDB;",

    "CREATE TABLE IF NOT EXISTS search_history (
        id INT AUTO_INCREMENT PRIMARY KEY,
        id_buyer INT NOT NULL,
        search_query VARCHAR(255) NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_buyer_search (id_buyer),
        FOREIGN KEY (id_buyer) REFERENCES buyer(id) ON DELETE CASCADE
    ) ENGINE=InnoDB;",

    "CREATE TABLE IF NOT EXISTS password_resets (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        email VARCHAR(255) NOT NULL DEFAULT '',
        code VARCHAR(128) NOT NULL,
        channel VARCHAR(20) NOT NULL,
        expires_at DATETIME NOT NULL,
        used TINYINT(1) DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_code (code),
        FOREIGN KEY (user_id) REFERENCES buyer(id) ON DELETE CASCADE
    ) ENGINE=InnoDB;",

    "CREATE TABLE IF NOT EXISTS refresh_tokens (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        user_type VARCHAR(20) NOT NULL,
        token VARCHAR(128) NOT NULL UNIQUE,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        expires_at DATETIME NOT NULL,
        INDEX idx_refresh_token (token)
    ) ENGINE=InnoDB;",

];

foreach ($queries as $query) {
    $pdo->exec($query);
}