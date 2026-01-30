<?php
$host = '127.0.0.1';
$user = 'root';
$pass = '';

$mysqli = new mysqli($host, $user, $pass);

if ($mysqli->connect_error) {
    die('Connect Error (' . $mysqli->connect_errno . ') ' . $mysqli->connect_error);
}

if ($mysqli->query('CREATE DATABASE IF NOT EXISTS restaurant_system')) {
    echo "Database restaurant_system created successfully\n";
} else {
    echo "Error creating database: " . $mysqli->error . "\n";
}

$mysqli->close();
?>