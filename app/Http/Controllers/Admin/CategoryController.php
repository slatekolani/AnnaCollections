<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class CategoryController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Categories/Index', [
            'categories' => Category::orderBy('display_order')->get(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/Categories/Create');
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'name'          => 'required|string|max:255|unique:categories,name',
            'description'   => 'nullable|string|max:500',
            'image'         => 'nullable|image|max:4096',
            'is_active'     => 'boolean',
        ]);

        $slug = Str::slug($data['name']);
        // Ensure unique slug
        $base = $slug;
        $i = 1;
        while (Category::where('slug', $slug)->exists()) {
            $slug = $base . '-' . $i++;
        }

        $imagePath = null;
        if ($request->hasFile('image')) {
            $file = $request->file('image');
            $filename = Str::random(40) . '.' . $file->getClientOriginalExtension();
            $file->move(public_path('images/categories'), $filename);
            $imagePath = 'images/categories/' . $filename;
        }

        $maxOrder = Category::max('display_order') ?? 0;

        Category::create([
            'name'          => $data['name'],
            'slug'          => $slug,
            'description'   => $data['description'] ?? null,
            'image_path'    => $imagePath,
            'display_order' => $maxOrder + 1,
            'is_active'     => $data['is_active'] ?? true,
        ]);

        return redirect()->route('admin.categories.index')
            ->with('success', 'Collection created successfully.');
    }

    public function show(Category $category): Response
    {
        $category->load(['products.primaryImage']);

        return Inertia::render('Admin/Categories/Show', compact('category'));
    }

    public function edit(Category $category): Response
    {
        return Inertia::render('Admin/Categories/Edit', compact('category'));
    }

    public function update(Request $request, Category $category): RedirectResponse
    {
        $data = $request->validate([
            'description' => 'nullable|string|max:500',
            'image'       => 'nullable|image|max:4096',
        ]);

        if ($request->hasFile('image')) {
            if ($category->image_path) {
                File::delete(public_path($category->image_path));
            }
            $file = $request->file('image');
            $filename = Str::random(40) . '.' . $file->getClientOriginalExtension();
            $file->move(public_path('images/categories'), $filename);
            $data['image_path'] = 'images/categories/' . $filename;
        }

        unset($data['image']);
        $category->update($data);

        return redirect()->route('admin.categories.index')
            ->with('success', 'Collection updated successfully.');
    }

    public function destroy(Category $category): RedirectResponse
    {
        if ($category->image_path) {
            File::delete(public_path($category->image_path));
        }
        $category->delete();

        return redirect()->route('admin.categories.index')
            ->with('success', 'Collection deleted.');
    }
}
