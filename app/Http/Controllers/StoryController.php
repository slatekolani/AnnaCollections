<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Inertia\Response;

class StoryController extends Controller
{
    public function index(): Response
    {
        $founderPhoto = file_exists(public_path('images/about/founder.jpg'))
            ? asset('images/about/founder.jpg')
            : null;

        return Inertia::render('OurStory', compact('founderPhoto'));
    }
}
