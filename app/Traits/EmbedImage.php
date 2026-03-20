<?php

namespace App\Traits;

trait EmbedImage
{
    /**
     * Fetch a Product by slug and return its primary image relative path
     * (e.g. "images/products/filename.jpg") for CID embedding in email templates.
     * Use $message->embed(public_path($path)) inside Blade views.
     */
    protected function productImagePath(string $slug): ?string
    {
        $product = \App\Models\Product::where('slug', $slug)
            ->with('primaryImage')
            ->first();

        if (!$product || !$product->primaryImage) {
            return null;
        }

        $path = $product->primaryImage->image_path;

        return file_exists(public_path($path)) ? $path : null;
    }
}
