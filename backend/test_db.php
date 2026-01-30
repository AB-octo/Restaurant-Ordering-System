<?php
echo "PHP Version: " . PHP_VERSION . "\n";
echo "Active Extensions:\n";
print_r(get_loaded_extensions());

$host = '127.0.0.1';
$db = 'restaurant_system';
$user = 'root';
$pass = '';
$charset = 'utf8mb4';

$dsn = "mysql:host=$host;dbname=$db;charset=$charset";
$options = [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES => false,
];

try {
    $pdo = new PDO($dsn, $user, $pass, $options);
    echo "Connection to restaurant_system successful!\n";
} catch (\PDOException $e) {
    echo "Connection failed: " . $e->getMessage() . "\n";

    // Try without DB name to see if it's a DB existence issue
    try {
        $pdo = new PDO("mysql:host=$host", $user, $pass, $options);
        echo "Connection to MySQL host (no db) successful!\n";
    } catch (\PDOException $e2) {
        echo "Connection to MySQL host failed: " . $e2->getMessage() . "\n";
    }
}
?>