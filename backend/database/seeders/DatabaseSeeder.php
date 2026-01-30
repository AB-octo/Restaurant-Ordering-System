<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Category;
use App\Models\MenuItem;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Admin user
        User::create([
            'name' => 'Admin User',
            'email' => 'admin@foodcode.com',
            'password' => Hash::make('password'),
            'role' => 'admin',
        ]);

        // Staff user
        User::create([
            'name' => 'Kitchen Staff',
            'email' => 'kitchen@foodcode.com',
            'password' => Hash::make('password'),
            'role' => 'staff',
        ]);

        // Customer user
        User::create([
            'name' => 'John Doe',
            'email' => 'customer@gmail.com',
            'password' => Hash::make('password'),
            'role' => 'customer',
        ]);

        // Categories
        $categories = [
            'Appetizers',
            'Seafood platters',
            'Fish',
            'Shrimp',
            'Crab',
            'Squid',
            'Rice',
            'Drinks',
            'Dessert'
        ];

        foreach ($categories as $catName) {
            $category = Category::create(['name' => $catName]);

            // Add some dummy items for 'Rice'
            if ($catName === 'Rice') {
                MenuItem::create([
                    'category_id' => $category->id,
                    'name' => 'Spicy Shrimp Rice',
                    'price' => 8.99,
                    'image' => 'https://via.placeholder.com/150',
                    'is_available' => true,
                ]);
            }
        }
    }
}
