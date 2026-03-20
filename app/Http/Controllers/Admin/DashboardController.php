<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Product;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Dashboard', [
            'stats' => [
                'total_products'   => Product::count(),
                'available'        => Product::where('is_available', true)->count(),
                'featured'         => Product::where('is_featured', true)->count(),
                'categories'       => Category::where('is_active', true)->count(),
            ],
            'recent' => Product::with(['primaryImage', 'category'])->latest()->take(5)->get(),
        ]);
    }
}
