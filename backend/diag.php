<?php
require __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

try {
    echo "Attempting connection to database " . env('DB_DATABASE') . " on " . env('DB_HOST') . "...\n";
    DB::connection()->getPdo();
    echo "Connection successful!\n";

    echo "Checking migrations table...\n";
    if (Schema::hasTable('migrations')) {
        echo "Migrations table exists.\n";
        $migrations = DB::table('migrations')->get();
        echo "Count: " . count($migrations) . "\n";
    } else {
        echo "Migrations table DOES NOT exist.\n";
    }
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
    echo "Trace: " . $e->getTraceAsString() . "\n";
}
