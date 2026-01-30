<?php
function testConn($host)
{
    echo "Testing $host...\n";
    try {
        $pdo = new PDO("mysql:host=$host", 'root', '');
        echo "  Connection to $host successful!\n";
        return $pdo;
    } catch (Exception $e) {
        echo "  Connection to $host failed: " . $e->getMessage() . "\n";
        return null;
    }
}

$pdo = testConn('127.0.0.1');
if (!$pdo)
    $pdo = testConn('localhost');

if ($pdo) {
    try {
        $pdo->exec("CREATE DATABASE IF NOT EXISTS foodcode_db");
        echo "Database foodcode_db created or exists.\n";
        $pdo->exec("USE foodcode_db");
        $pdo->exec("CREATE TABLE test_table (id INT)");
        echo "Test table created in foodcode_db successfully.\n";
    } catch (Exception $e) {
        echo "Operation failed: " . $e->getMessage() . "\n";
    }
}
