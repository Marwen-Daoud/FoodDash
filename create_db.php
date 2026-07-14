<?php
// Test connection with various common XAMPP root passwords
$passwords = ['', 'root', 'toor', 'mysql', 'admin', 'password', '1234', 'xampp'];
foreach ($passwords as $pass) {
    try {
        $pdo = new PDO('mysql:host=127.0.0.1;port=3306', 'root', $pass, [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::MYSQL_ATTR_INIT_COMMAND => "SET NAMES utf8mb4"
        ]);
        echo "SUCCESS with password: '" . $pass . "'\n";
        $pdo->exec("CREATE DATABASE IF NOT EXISTS food_delivery CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");
        echo "Database food_delivery created/verified!\n";
        break;
    } catch (PDOException $e) {
        echo "FAIL with '" . $pass . "': " . $e->getMessage() . "\n";
    }
}
