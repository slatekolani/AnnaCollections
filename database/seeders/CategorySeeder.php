<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        DB::statement('SET FOREIGN_KEY_CHECKS=0');
        DB::table('categories')->truncate();
        DB::statement('SET FOREIGN_KEY_CHECKS=1');

        $categories = [
            [
                'name'          => 'Bridal Couture',
                'slug'          => 'bridal-couture',
                'description'   => 'Custom-made bridal gowns crafted exclusively for your most unforgettable day. Wedding dresses, pre-wedding, reception, traditional bridal attire and luxury event gowns.',
                'display_order' => 1,
                'is_active'     => true,
            ],
            [
                'name'          => 'Bridal Ready-to-Wear',
                'slug'          => 'bridal-ready-to-wear',
                'description'   => 'Exquisite RTW bridal collections for boutiques, retailers and brides who want ready gowns. Limited collections and wholesale orders available.',
                'display_order' => 2,
                'is_active'     => true,
            ],
            [
                'name'          => 'Little Princess Collection',
                'slug'          => 'little-princess-collection',
                'description'   => 'Luxurious event dresses for your little one. Birthday celebrations, communion, flower girl, baptism and special family events.',
                'display_order' => 3,
                'is_active'     => true,
            ],
        ];

        foreach ($categories as $cat) {
            Category::create(array_merge($cat, ['created_at' => now(), 'updated_at' => now()]));
        }
    }
}
