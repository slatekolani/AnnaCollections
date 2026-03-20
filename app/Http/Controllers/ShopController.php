<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Product;
use Inertia\Inertia;
use Inertia\Response;

class ShopController extends Controller
{
    public function index(): Response
    {
        $categories = Category::where('is_active', true)->orderBy('display_order')->get();

        $products = Product::where('is_available', true)
            ->with(['primaryImage', 'category'])
            ->latest()
            ->paginate(12);

        return Inertia::render('Shop/Index', compact('categories', 'products'));
    }

    public function category(Category $category): Response
    {
        $categories = Category::where('is_active', true)->orderBy('display_order')->get();

        $products = $category->products()
            ->where('is_available', true)
            ->with(['primaryImage'])
            ->latest()
            ->paginate(12);

        return Inertia::render('Shop/Category', compact('category', 'categories', 'products'));
    }

    public function product(Product $product): Response
    {
        $product->load(['images', 'primaryImage', 'category']);

        $related = Product::where('category_id', $product->category_id)
            ->where('id', '!=', $product->id)
            ->where('is_available', true)
            ->with('primaryImage')
            ->take(4)
            ->get();

        return Inertia::render('Shop/Product', compact('product', 'related'));
    }
}
