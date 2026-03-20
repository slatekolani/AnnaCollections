<?php

use App\Http\Controllers\Admin\AboutController as AdminAboutController;
use App\Http\Controllers\Admin\CategoryController as AdminCategoryController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\ProductController as AdminProductController;
use App\Http\Controllers\AppointmentController;
use App\Http\Controllers\EnquiryController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ShopController;
use App\Http\Controllers\StoryController;
use Illuminate\Support\Facades\Route;

// ── Sitemap ───────────────────────────────────────────────────────────────────
Route::get('/sitemap.xml', function () {
    $products   = \App\Models\Product::where('is_active', true)->get(['slug', 'updated_at']);
    $categories = \App\Models\Category::where('is_active', true)->get(['slug', 'updated_at']);
    $base       = rtrim(config('app.url'), '/');

    $urls = collect([
        ['loc' => $base . '/',                 'priority' => '1.0',  'changefreq' => 'weekly'],
        ['loc' => $base . '/shop',             'priority' => '0.9',  'changefreq' => 'daily'],
        ['loc' => $base . '/our-story',        'priority' => '0.7',  'changefreq' => 'monthly'],
        ['loc' => $base . '/book-appointment', 'priority' => '0.8',  'changefreq' => 'monthly'],
    ]);

    foreach ($categories as $cat) {
        $urls->push(['loc' => $base . '/shop/' . $cat->slug, 'priority' => '0.8', 'changefreq' => 'weekly', 'lastmod' => $cat->updated_at->toAtomString()]);
    }
    foreach ($products as $p) {
        $urls->push(['loc' => $base . '/products/' . $p->slug, 'priority' => '0.7', 'changefreq' => 'weekly', 'lastmod' => $p->updated_at->toAtomString()]);
    }

    $xml  = '<?xml version="1.0" encoding="UTF-8"?>' . "\n";
    $xml .= '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' . "\n";
    foreach ($urls as $url) {
        $xml .= "  <url>\n    <loc>{$url['loc']}</loc>\n";
        if (!empty($url['lastmod']))   $xml .= "    <lastmod>{$url['lastmod']}</lastmod>\n";
        if (!empty($url['changefreq'])) $xml .= "    <changefreq>{$url['changefreq']}</changefreq>\n";
        if (!empty($url['priority']))  $xml .= "    <priority>{$url['priority']}</priority>\n";
        $xml .= "  </url>\n";
    }
    $xml .= '</urlset>';

    return response($xml, 200)->header('Content-Type', 'application/xml');
})->name('sitemap');

// ── Public store ──────────────────────────────────────────────────────────────
Route::get('/', [HomeController::class, 'index'])->name('home');
Route::get('/shop', [ShopController::class, 'index'])->name('shop');
Route::get('/shop/{category:slug}', [ShopController::class, 'category'])->name('shop.category');
Route::get('/products/{product:slug}', [ShopController::class, 'product'])->name('product');

// ── Our Story ─────────────────────────────────────────────────────────────────
Route::get('/our-story', [StoryController::class, 'index'])->name('our-story');

// ── Book Appointment ──────────────────────────────────────────────────────────
Route::get('/book-appointment', [AppointmentController::class, 'create'])->name('appointment.create');
Route::post('/book-appointment', [AppointmentController::class, 'store'])->name('appointment.store');

// ── Enquiry ───────────────────────────────────────────────────────────────────
Route::post('/enquiry', [EnquiryController::class, 'store'])->name('enquiry.store');

// ── Orders ────────────────────────────────────────────────────────────────────
Route::get('/order/checkout', [OrderController::class, 'checkout'])->name('order.checkout');
Route::post('/order', [OrderController::class, 'store'])->name('order.store');

// ── Admin ─────────────────────────────────────────────────────────────────────
Route::middleware(['auth'])->prefix('dashboard')->name('admin.')->group(function () {
    Route::get('/', [DashboardController::class, 'index'])->name('dashboard');

    Route::resource('products', AdminProductController::class);
    Route::delete('product-images/{image}', [AdminProductController::class, 'destroyImage'])
        ->name('product-images.destroy');

    Route::get('about', [AdminAboutController::class, 'edit'])->name('about.edit');
    Route::post('about', [AdminAboutController::class, 'update'])->name('about.update');

    Route::get('categories', [AdminCategoryController::class, 'index'])->name('categories.index');
    Route::get('categories/create', [AdminCategoryController::class, 'create'])->name('categories.create');
    Route::get('categories/{category}', [AdminCategoryController::class, 'show'])->name('categories.show');
    Route::post('categories', [AdminCategoryController::class, 'store'])->name('categories.store');
    Route::get('categories/{category}/edit', [AdminCategoryController::class, 'edit'])->name('categories.edit');
    Route::post('categories/{category}', [AdminCategoryController::class, 'update'])->name('categories.update');
    Route::delete('categories/{category}', [AdminCategoryController::class, 'destroy'])->name('categories.destroy');
});

// ── Profile ───────────────────────────────────────────────────────────────────
Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
