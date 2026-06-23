<?php

require_once __DIR__ . '/../config/conexion.php';

echo "Iniciando el volcado de datos de prueba (Seeder)...\n";

try {
    $pdo->exec("SET FOREIGN_KEY_CHECKS = 0;");
    
    $tables = ['comment', 'qualification', 'catalog', 'compatibility', 'replacement', 'vehicle', 'admin', 'businessman', 'model', 'brand', 'Criticality', 'Function_tec', 'buyer', 'trade'];
    foreach ($tables as $table) {
        $pdo->exec("TRUNCATE TABLE `$table`;");
    }
    
    $pdo->exec("SET FOREIGN_KEY_CHECKS = 1;");

    // 1. TABLA: trade (Comercios)
    echo "Insertando comercios...\n";
    $trades = [
        ['Repuestos El Trébol', 'Av. Intercomunal Nro 45', 'J-12345678-0'],
        ['Multiservicios Autofast', 'Calle Los Cerezos Local 12', 'J-87654321-9'],
        ['Frenos y Embragues del Centro', 'Zona Industrial II, Galpón B', 'J-45678912-3']
    ];
    $stmtTrade = $pdo->prepare("INSERT IGNORE INTO trade (name, address, id_fiscal) VALUES (?, ?, ?)");
    foreach ($trades as $t) { $stmtTrade->execute($t); }


    // 2. TABLA: buyer (Compradores)
    echo "Insertando usuarios (Compradores)...\n";
    $passwordHash = password_hash('password123', PASSWORD_DEFAULT);
    $buyers = [
        ['Juan', 'Pérez', 'V-19876543', '0414-1112233', 'Urb. La Viña', 'juan@example.com', $passwordHash],
        ['María', 'Rodríguez', 'V-21444555', '0424-5556677', 'Av. Bolívar Norte', 'maria@example.com', $passwordHash],
        ['Carlos', 'Mendoza', 'V-15333222', '0412-9998877', 'Guacara Centro', 'carlos_vendedor@example.com', $passwordHash],
        ['Ana', 'Gómez', 'V-18222111', '0416-4443322', 'San Diego', 'ana_vendedor@example.com', $passwordHash]
    ];
    $stmtBuyer = $pdo->prepare("INSERT IGNORE INTO buyer (name, lastname, ci, phone, address, email, password) VALUES (?, ?, ?, ?, ?, ?, ?)");
    foreach ($buyers as $b) { $stmtBuyer->execute($b); }


    // 3. TABLA: businessman (Vincular usuarios como comerciantes)
    echo "Asignando roles de vendedores...\n";
    $stmtIdBuyer1 = $pdo->query("SELECT id FROM buyer WHERE email = 'carlos_vendedor@example.com'")->fetchColumn();
    $stmtIdBuyer2 = $pdo->query("SELECT id FROM buyer WHERE email = 'ana_vendedor@example.com'")->fetchColumn();
    $stmtIdTrade1 = $pdo->query("SELECT id FROM trade WHERE name = 'Repuestos El Trébol'")->fetchColumn();
    $stmtIdTrade2 = $pdo->query("SELECT id FROM trade WHERE name = 'Multiservicios Autofast'")->fetchColumn();

    $businessmen = [
        [$stmtIdBuyer1, $stmtIdTrade1],
        [$stmtIdBuyer2, $stmtIdTrade2]
    ];
    $stmtBiz = $pdo->prepare("INSERT IGNORE INTO businessman (id_buyer, id_trade) VALUES (?, ?)");
    foreach ($businessmen as $biz) { $stmtBiz->execute($biz); }


    // 4. TABLA: brand (Marcas)
    echo "Insertando marcas...\n";
    $brands = [
        ['Toyota', 'Fabricante japonés de automóviles de alta confiabilidad.'],
        ['Chevrolet', 'Marca automotriz global de origen estadounidense.'],
        ['Ford', 'Fabricante multinacional de vehículos estadounidense.'],
        ['Brembo', 'Marca premium de sistemas de frenos de alto rendimiento.'],
        ['Sylvania', 'Líder en soluciones de iluminación automotriz y focos.'],
        ['NGK', 'Especialistas mundiales en bujías y componentes de encendido.'],
        ['K&N', 'Fabricante de filtros de aire de alto flujo y rendimiento.']
    ];
    $stmtBrand = $pdo->prepare("INSERT IGNORE INTO brand (name, description) VALUES (?, ?)");
    foreach ($brands as $br) { $stmtBrand->execute($br); }


    // 5. TABLA: model (Modeles de vehículos asociados a marcas)
    echo "Insertando modelos de vehículos...\n";
    $idToyota = $pdo->query("SELECT id FROM brand WHERE name = 'Toyota'")->fetchColumn();
    $idChevrolet = $pdo->query("SELECT id FROM brand WHERE name = 'Chevrolet'")->fetchColumn();
    $idFord = $pdo->query("SELECT id FROM brand WHERE name = 'Ford'")->fetchColumn();

    $models = [
        ['Corolla', 'Sedán compacto', $idToyota],
        ['Hilux', 'Pick-up mediana todo terreno', $idToyota],
        ['Cruze', 'Sedán mediano familiar', $idChevrolet],
        ['Onix', 'Hatchback compacto urbano', $idChevrolet],
        ['Mustang', 'Deportivo Coupe de alto rendimiento', $idFord],
        ['F-150', 'Pick-up de tamaño completo', $idFord]
    ];
    $stmtModel = $pdo->prepare("INSERT IGNORE INTO model (name, description, id_brand) VALUES (?, ?, ?)");
    foreach ($models as $m) { $stmtModel->execute($m); }


    // 6. TABLA: vehicle (Vehículos de los compradores para personalización)
    echo "Asignando vehículos a compradores...\n";
    $idJuan = $pdo->query("SELECT id FROM buyer WHERE email = 'juan@example.com'")->fetchColumn();
    $idMaria = $pdo->query("SELECT id FROM buyer WHERE email = 'maria@example.com'")->fetchColumn();
    $idCorolla = $pdo->query("SELECT id FROM model WHERE name = 'Corolla'")->fetchColumn();
    $idCruze = $pdo->query("SELECT id FROM model WHERE name = 'Cruze'")->fetchColumn();

    $vehicles = [
        ['AA123BB', 2015, $idCorolla, $idJuan],
        ['X456YZ', 2018, $idCruze, $idMaria]
    ];
    $stmtVeh = $pdo->prepare("INSERT IGNORE INTO vehicle (plate, year, id_model, id_buyer) VALUES (?, ?, ?, ?)");
    foreach ($vehicles as $v) { $stmtVeh->execute($v); }


    // 7. TABLA: Function_tec (Funciones técnicas / Categorías del Home)
    echo "Insertando categorías técnicas...\n";
    $functions = [
        ['Frenos', 'Componentes mecánicos e hidráulicos para detener el vehículo.'],
        ['Motor', 'Piezas internas y externas del bloque motor y combustión.'],
        ['Iluminación', 'Focos, faros y sistemas eléctricos de visibilidad.'],
        ['Filtración', 'Filtros de aire, aceite, habitáculo y combustible.'],
        ['Suspensión', 'Amortiguadores, espirales y brazos de control.'],
        ['Transmisión', 'Embragues, cajas de cambio y diferenciales.'],
        ['Eléctrico', 'Sistemas eléctricos y electrónicos del vehículo.'],
        ['Accesorios', 'Componentes estéticos, de confort o electrónicos.']
    ];
    $stmtFunc = $pdo->prepare("INSERT IGNORE INTO Function_tec (name, description) VALUES (?, ?)");
    foreach ($functions as $f) { $stmtFunc->execute($f); }


    // 8. TABLA: Criticality (Criticidad de la pieza)
    echo "Insertando niveles de criticidad...\n";
    $criticalities = [
        ['Alta', 'La falla de esta pieza inmoviliza el vehículo o compromete gravemente la seguridad.'],
        ['Media', 'Afecta el rendimiento general del carro, pero permite desplazamientos cortos.'],
        ['Baja', 'Componentes estéticos, de confort o accesorios no mecánicos.']
    ];
    $stmtCrit = $pdo->prepare("INSERT IGNORE INTO Criticality (name, description) VALUES (?, ?)");
    foreach ($criticalities as $c) { $stmtCrit->execute($c); }


    // 9. TABLA: replacement (Catálogo base de Repuestos existentes)
    echo "Insertando piezas de repuestos base...\n";
    $fFrenos = $pdo->query("SELECT id FROM Function_tec WHERE name = 'Frenos'")->fetchColumn();
    $fMotor = $pdo->query("SELECT id FROM Function_tec WHERE name = 'Motor'")->fetchColumn();
    $fIlum = $pdo->query("SELECT id FROM Function_tec WHERE name = 'Iluminación'")->fetchColumn();
    $fFilt = $pdo->query("SELECT id FROM Function_tec WHERE name = 'Filtración'")->fetchColumn();
    $fSusp = $pdo->query("SELECT id FROM Function_tec WHERE name = 'Suspensión'")->fetchColumn();
    $fTrans = $pdo->query("SELECT id FROM Function_tec WHERE name = 'Transmisión'")->fetchColumn();
    $fElct = $pdo->query("SELECT id FROM Function_tec WHERE name = 'Eléctrico'")->fetchColumn();
    $fAccs = $pdo->query("SELECT id FROM Function_tec WHERE name = 'Accesorios'")->fetchColumn();
    $bBrembo = $pdo->query("SELECT id FROM brand WHERE name = 'Brembo'")->fetchColumn();
    $bSylvania = $pdo->query("SELECT id FROM brand WHERE name = 'Sylvania'")->fetchColumn();
    $bNgk = $pdo->query("SELECT id FROM brand WHERE name = 'NGK'")->fetchColumn();
    $bKn = $pdo->query("SELECT id FROM brand WHERE name = 'K&N'")->fetchColumn();

    $cAlta = $pdo->query("SELECT id FROM Criticality WHERE name = 'Alta'")->fetchColumn();
    $cMedia = $pdo->query("SELECT id FROM Criticality WHERE name = 'Media'")->fetchColumn();

    $replacements = [
        ['Juego de Pastillas de Freno Cerámicas Premium (Delanteras)', $fFrenos, $bBrembo, $cAlta, 'Ofrecen una frenada potente y silenciosa con baja emisión de polvo.'],
        ['Foco Halógeno SilverStar Ultra (Paquete de 2)', $fIlum, $bSylvania, $cAlta, 'Luz más brillante en carretera para una conducción nocturna segura.'],
        ['Bujía de Iridio IX (Paquete de 4)', $fMotor, $bNgk, $cMedia, 'Diseñadas específicamente para el entusiasta del rendimiento, óptima ignición.'],
        ['Filtro de Aire de Alto Rendimiento', $fFilt, $bKn, $cMedia, 'Filtro lavable y reutilizable que aumenta los caballos de fuerza y la aceleración.']
    ];
    $stmtRep = $pdo->prepare("INSERT IGNORE INTO replacement (name, id_function_tec, id_brand, id_criticality, description) VALUES (?, ?, ?, ?, ?)");
    foreach ($replacements as $r) { $stmtRep->execute($r); }


    // 10. TABLA: compatibility (Compatibilidad pieza - modelo vehículo)
    echo "Estableciendo compatibilidades de repuestos...\n";
    $rFrenos = $pdo->query("SELECT id FROM replacement WHERE name LIKE '%Pastillas%'")->fetchColumn();
    $rBujia = $pdo->query("SELECT id FROM replacement WHERE name LIKE '%Bujía%'")->fetchColumn();
    
    // Las pastillas Brembo le sirven al Corolla (2010 a 2020)
    $compatibilities = [
        [2010, 2020, $rFrenos, $idCorolla],
        [2012, 2022, $rBujia, $idCorolla],
        [2016, 2021, $rBujia, $idCruze]
    ];
    $stmtComp = $pdo->prepare("INSERT IGNORE INTO compatibility (start_year, end_year, id_replacement, id_model) VALUES (?, ?, ?, ?)");
    foreach ($compatibilities as $cp) { $stmtComp->execute($cp); }


    // 11. TABLA: catalog (Inventario a la venta por los comerciantes con PRECIOS)
    echo "Publicando repuestos en el catálogo general de ventas...\n";
    $rFoco = $pdo->query("SELECT id FROM replacement WHERE name LIKE '%Foco%'")->fetchColumn();
    $rFiltro = $pdo->query("SELECT id FROM replacement WHERE name LIKE '%Filtro%'")->fetchColumn();
    
    $bizCarlos = $pdo->query("SELECT id FROM businessman WHERE id_buyer = $stmtIdBuyer1")->fetchColumn();
    $bizAna = $pdo->query("SELECT id FROM businessman WHERE id_buyer = $stmtIdBuyer2")->fetchColumn();

    $catalogs = [
        [71.99, $bizCarlos, $rFrenos],
        [45.50, $bizCarlos, $rFoco],
        [32.00, $bizAna, $rBujia],
        [54.99, $bizAna, $rFiltro]
    ];
    $stmtCat = $pdo->prepare("INSERT IGNORE INTO catalog (price, id_businessman, id_replacement) VALUES (?, ?, ?)");
    foreach ($catalogs as $ct) { $stmtCat->execute($ct); }


    // 12. TABLA: qualification (Calificaciones de estrellas de compradores)
    echo "Insertando puntuaciones y estrellas de los productos...\n";
    $catFrenos = $pdo->query("SELECT id FROM catalog WHERE id_replacement = $rFrenos")->fetchColumn();
    $catBujia = $pdo->query("SELECT id FROM catalog WHERE id_replacement = $rBujia")->fetchColumn();

    $qualifications = [
        [5, $idJuan, $catFrenos],
        [4, $idMaria, $catFrenos],
        [5, $idJuan, $catBujia]
    ];
    $stmtQual = $pdo->prepare("INSERT IGNORE INTO qualification (value, id_buyer, id_catalog) VALUES (?, ?, ?)");
    foreach ($qualifications as $q) { $stmtQual->execute($q); }


    // 13. TABLA: admin (Administrador del sistema)
    echo "Asignando rol de administrador...\n";
    $stmtAdmin = $pdo->prepare("INSERT IGNORE INTO admin (id_buyer) VALUES (?)");
    $stmtAdmin->execute([$idMaria]);


    // 14. TABLA: sale (Ventas realizadas)
    echo "Insertando ventas realizadas...\n";
    $catFoco = $pdo->query("SELECT id FROM catalog WHERE id_replacement = $rFoco")->fetchColumn();
    $catFiltro = $pdo->query("SELECT id FROM catalog WHERE id_replacement = $rFiltro")->fetchColumn();

    $salesData = [
        [$idJuan, $catFrenos, 1, '2026-06-15 10:30:00'],
        [$idMaria, $catFrenos, 1, '2026-06-16 14:00:00'],
        [$idJuan, $catBujia, 2, '2026-06-17 09:15:00'],
        [$idMaria, $catBujia, 1, '2026-06-18 16:45:00'],
        [$idJuan, $catFrenos, 1, '2026-06-19 11:20:00'],
    ];
    if ($catFoco) {
        $salesData[] = [$idMaria, $catFoco, 1, '2026-06-20 08:00:00'];
        $salesData[] = [$idMaria, $catFoco, 1, '2026-06-22 15:10:00'];
    }
    if ($catFiltro) {
        $salesData[] = [$idJuan, $catFiltro, 2, '2026-06-23 12:00:00'];
    }
    $salesData[] = [$idJuan, $catBujia, 3, '2026-06-21 13:30:00'];
    $stmtSale = $pdo->prepare("INSERT IGNORE INTO sale (id_buyer, id_catalog, quantity, sale_date) VALUES (?, ?, ?, ?)");
    foreach ($salesData as $sd) { $stmtSale->execute($sd); }

    // 15. TABLA: comment (Comentarios / Reseñas de los compradores)
    echo "Agregando reseñas escritas...\n";
    $comments = [
        ['Excelente frenado. Cero ruidos molestos en mi Corolla.', $idJuan, $catFrenos],
        ['Fácil instalación y la chispa mejoró notablemente la estabilidad del motor.', $idMaria, $catBujia]
    ];
    $stmtComm = $pdo->prepare("INSERT IGNORE INTO comment (message, id_buyer, id_catalog) VALUES (?, ?, ?)");
    foreach ($comments as $cm) { $stmtComm->execute($cm); }

    echo "\n¡Éxito! Base de datos poblada perfectamente con datos automotrices de prueba.\n";

} catch (PDOException $e) {
    echo "\nError crítico en el Seeder: " . $e->getMessage() . "\n";
}