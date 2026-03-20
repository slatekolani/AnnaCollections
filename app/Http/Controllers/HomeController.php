<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Product;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function index(): Response
    {
        $categories = Category::where('is_active', true)
            ->orderBy('display_order')
            ->withCount(['products' => fn ($q) => $q->where('is_available', true)])
            ->get();

        $featured = Product::where('is_featured', true)
            ->where('is_available', true)
            ->with(['primaryImage', 'category'])
            ->latest()
            ->take(8)
            ->get();

        return Inertia::render('Welcome', compact('categories', 'featured'));
    }
}
