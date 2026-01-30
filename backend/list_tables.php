<?php
$mysqli = new mysqli('localhost', 'root', '', 'restaurant_system');
if ($mysqli->connect_error) {
    die("Connection failed: " . $mysqli->connect_error . "\n");
}
echo "Connected to restaurant_system\n";
$result = $mysqli->query("SHOW TABLES");
if ($result) {
    while ($row = $result->fetch_array()) {
        echo "Table: " . $row[0] . "\n";
    }
} else {
    echo "Error: " . $mysqli->error . "\n";
}
$mysqli->close();
