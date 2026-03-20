<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        \App\Models\User::firstOrCreate(
            ['email' => 'anna@annacollections.co.tz'],
            [
                'name'     => 'Anna Peter Lunguya',
                'password' => Hash::make('Anna123--123'),
            ]
        );

        $this->call(CategorySeeder::class);
    }
}
