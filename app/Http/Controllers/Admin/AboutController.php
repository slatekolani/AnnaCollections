<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AboutController extends Controller
{
    public function edit(): Response
    {
        $founderPhoto = file_exists(public_path('images/about/founder.jpg'))
            ? asset('images/about/founder.jpg')
            : null;

        return Inertia::render('Admin/About/Edit', compact('founderPhoto'));
    }

    public function update(Request $request): RedirectResponse
    {
        $request->validate([
            'photo' => 'required|image|max:6144',
        ]);

        $request->file('photo')->move(public_path('images/about'), 'founder.jpg');

        return back()->with('success', 'Founder photo updated successfully.');
    }
}
