<?php
$mysqli = new mysqli('127.0.0.1', 'root', '', 'foodcode_restaurant_db');
if ($mysqli->connect_error) {
    die("Connection failed: " . $mysqli->connect_error . "\n");
}
echo "Connected to foodcode_restaurant_db\n";
$result = $mysqli->query("SHOW TABLES");
if ($result) {
    while ($row = $result->fetch_array()) {
        echo "Table: " . $row[0] . "\n";
    }
} else {
    echo "Error: " . $mysqli->error . "\n";
}
$mysqli->close();
