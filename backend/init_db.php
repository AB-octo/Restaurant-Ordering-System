<?php
try {
    $pdo = new PDO('mysql:host=127.0.0.1', 'root', '');
    $pdo->exec("CREATE DATABASE IF NOT EXISTS foodcode_restaurant_db");
    echo "Database created\n";
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
