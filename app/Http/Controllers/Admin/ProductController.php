<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Product;
use App\Models\ProductImage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    public function index(): Response
    {
        $products = Product::with(['category', 'primaryImage'])
            ->latest()
            ->paginate(20);

        return Inertia::render('Admin/Products/Index', compact('products'));
    }

    public function create(): Response
    {
        $categories = Category::where('is_active', true)->orderBy('display_order')->get();

        return Inertia::render('Admin/Products/Create', compact('categories'));
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'name'        => 'required|string|max:255',
            'category_id' => 'required|exists:categories,id',
            'description' => 'nullable|string',
            'price'       => 'required|numeric|min:0',
            'is_featured' => 'boolean',
            'is_available'=> 'boolean',
            'images'      => 'nullable|array',
            'images.*'    => 'image|max:5120',
        ]);

        $product = Product::create([
            'name'         => $data['name'],
            'slug'         => Str::slug($data['name']) . '-' . Str::random(5),
            'category_id'  => $data['category_id'],
            'description'  => $data['description'] ?? null,
            'price'        => $data['price'],
            'is_featured'  => $data['is_featured'] ?? false,
            'is_available' => $data['is_available'] ?? true,
        ]);

        if ($request->hasFile('images')) {
            foreach ($request->file('images') as $index => $file) {
                $filename = Str::random(40) . '.' . $file->getClientOriginalExtension();
                $file->move(public_path('images/products'), $filename);
                ProductImage::create([
                    'product_id' => $product->id,
                    'image_path' => 'images/products/' . $filename,
                    'is_primary' => $index === 0,
                    'sort_order' => $index,
                ]);
            }
        }

        return redirect()->route('admin.products.index')->with('success', 'Design published successfully.');
    }

    public function show(Product $product): Response
    {
        $product->load(['images', 'category']);

        return Inertia::render('Admin/Products/Show', compact('product'));
    }

    public function edit(Product $product): Response
    {
        $product->load('images');
        $categories = Category::where('is_active', true)->orderBy('display_order')->get();

        return Inertia::render('Admin/Products/Edit', compact('product', 'categories'));
    }

    public function update(Request $request, Product $product): RedirectResponse
    {
        $data = $request->validate([
            'name'        => 'required|string|max:255',
            'category_id' => 'required|exists:categories,id',
            'description' => 'nullable|string',
            'price'       => 'required|numeric|min:0',
            'is_featured' => 'boolean',
            'is_available'=> 'boolean',
            'images'      => 'nullable|array',
            'images.*'    => 'image|max:5120',
        ]);

        $product->update([
            'name'         => $data['name'],
            'category_id'  => $data['category_id'],
            'description'  => $data['description'] ?? null,
            'price'        => $data['price'],
            'is_featured'  => $data['is_featured'] ?? false,
            'is_available' => $data['is_available'] ?? true,
        ]);

        if ($request->hasFile('images')) {
            $existingCount = $product->images()->count();
            foreach ($request->file('images') as $index => $file) {
                $filename = Str::random(40) . '.' . $file->getClientOriginalExtension();
                $file->move(public_path('images/products'), $filename);
                ProductImage::create([
                    'product_id' => $product->id,
                    'image_path' => 'images/products/' . $filename,
                    'is_primary' => $existingCount === 0 && $index === 0,
                    'sort_order' => $existingCount + $index,
                ]);
            }
        }

        return redirect()->route('admin.products.index')->with('success', 'Design updated successfully.');
    }

    public function destroy(Product $product): RedirectResponse
    {
        $product->delete();

        return redirect()->route('admin.products.index')->with('success', 'Design removed.');
    }

    public function destroyImage(ProductImage $image): RedirectResponse
    {
        $productId = $image->product_id;
        $wasPrimary = $image->is_primary;
        File::delete(public_path($image->image_path));
        $image->delete();

        if ($wasPrimary) {
            ProductImage::where('product_id', $productId)->orderBy('sort_order')->first()?->update(['is_primary' => true]);
        }

        return back()->with('success', 'Image removed.');
    }
}
