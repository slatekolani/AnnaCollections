<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">

    {{-- ── Dynamic title / Inertia head ─────────────────────────── --}}
    <title inertia>{{ config('app.name', 'Anna Collections') }}</title>
    @inertiaHead

    {{-- ── Robots ──────────────────────────────────────────────── --}}
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">

    {{-- ── Canonical ────────────────────────────────────────────── --}}
    <link rel="canonical" href="{{ config('app.url') . request()->getPathInfo() }}">

    {{-- ── Default SEO (overridden per-page via <Head> component) ── --}}
    <meta name="description" content="Anna Collections — award-winning luxury fashion brand from Dar es Salaam, Tanzania. Bridal couture, ready-to-wear collections and luxury kids event dresses. Every piece made to order.">
    <meta name="keywords" content="Anna Collections, luxury fashion Tanzania, bridal couture Dar es Salaam, wedding dresses Tanzania, kids event dresses, fashion designer Tanzania, Annacollections, made to order fashion, bridal gowns Dar es Salaam, Tanzania fashion brand">
    <meta name="author" content="Anna Collections">
    <meta name="theme-color" content="#1C0A00">

    {{-- ── Open Graph (Facebook, WhatsApp, LinkedIn) ──────────────── --}}
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="Anna Collections">
    <meta property="og:locale" content="en_TZ">
    <meta property="og:url" content="{{ config('app.url') . request()->getPathInfo() }}">
    <meta property="og:title" content="Anna Collections — Luxury Fashion, Dar es Salaam">
    <meta property="og:description" content="Award-winning bridal couture and luxury fashion from Dar es Salaam, Tanzania. Every piece handcrafted to order.">
    <meta property="og:image" content="{{ asset('Logo/Anna Collections Logo.jpg') }}">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="Anna Collections Logo">

    {{-- ── Twitter / X Card ────────────────────────────────────────── --}}
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="Anna Collections — Luxury Fashion, Dar es Salaam">
    <meta name="twitter:description" content="Award-winning bridal couture and luxury fashion from Dar es Salaam, Tanzania.">
    <meta name="twitter:image" content="{{ asset('Logo/Anna Collections Logo.jpg') }}">

    {{-- ── GEO / Local SEO ─────────────────────────────────────────── --}}
    <meta name="geo.region" content="TZ-02">
    <meta name="geo.placename" content="Dar es Salaam, Tanzania">
    <meta name="geo.position" content="-6.7924;39.2083">
    <meta name="ICBM" content="-6.7924, 39.2083">
    <meta name="language" content="English">
    <meta name="revisit-after" content="7 days">
    <meta name="coverage" content="Tanzania">
    <meta name="distribution" content="global">
    <meta name="rating" content="general">
    <meta name="target" content="all">

    {{-- ── Favicons ─────────────────────────────────────────────────── --}}
    {{-- Drop your generated files into public/favicons/ --}}
    <link rel="icon" type="image/x-icon" href="/favicon.ico">
    <link rel="icon" type="image/png" sizes="16x16"  href="/favicons/favicon-16x16.png">
    <link rel="icon" type="image/png" sizes="32x32"  href="/favicons/favicon-32x32.png">
    <link rel="icon" type="image/png" sizes="96x96"  href="/favicons/favicon-96x96.png">
    <link rel="apple-touch-icon" sizes="180x180"     href="/favicons/apple-touch-icon.png">
    <link rel="icon" type="image/png" sizes="192x192" href="/favicons/favicon-192x192.png">
    <link rel="icon" type="image/png" sizes="512x512" href="/favicons/favicon-512x512.png">
    <link rel="manifest" href="/favicons/site.webmanifest">
    <meta name="msapplication-TileColor" content="#1C0A00">
    <meta name="msapplication-TileImage" content="/favicons/favicon-192x192.png">

    {{-- ── Schema.org JSON-LD — LocalBusiness (GEO) ───────────────── --}}
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "ClothingStore",
      "@id": "{{ config('app.url') }}/#organization",
      "name": "Anna Collections",
      "alternateName": "Annacollections",
      "url": "{{ config('app.url') }}",
      "logo": "{{ asset('Logo/Anna Collections Logo.jpg') }}",
      "image": "{{ asset('Logo/Anna Collections Logo.jpg') }}",
      "description": "Award-winning luxury fashion brand from Dar es Salaam, Tanzania. Specialising in bridal couture, ready-to-wear collections and luxury kids event dresses. Every piece handcrafted to order.",
      "email": "info@annacollections.co.tz",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Dar es Salaam",
        "addressRegion": "Dar es Salaam Region",
        "addressCountry": "TZ"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "-6.7924",
        "longitude": "39.2083"
      },
      "areaServed": {
        "@type": "Country",
        "name": "Tanzania"
      },
      "sameAs": [
        "https://www.instagram.com/anna____collections/",
        "https://www.instagram.com/annacollections_kids/"
      ],
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
          "opens": "09:00",
          "closes": "18:00"
        }
      ],
      "priceRange": "TZS",
      "currenciesAccepted": "TZS",
      "paymentAccepted": "Cash, Mobile Money",
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Anna Collections Catalogue",
        "itemListElement": [
          { "@type": "Offer", "itemOffered": { "@type": "Product", "name": "Bridal Couture" } },
          { "@type": "Offer", "itemOffered": { "@type": "Product", "name": "Bridal Ready-to-Wear" } },
          { "@type": "Offer", "itemOffered": { "@type": "Product", "name": "Little Princess Collection" } }
        ]
      }
    }
    </script>

    {{-- ── Fonts ──────────────────────────────────────────────────── --}}
    <link rel="preconnect" href="https://fonts.bunny.net">
    <link href="https://fonts.bunny.net/css?family=figtree:400,500,600&display=swap" rel="stylesheet">

    {{-- ── Vite assets ─────────────────────────────────────────────── --}}
    @routes
    @viteReactRefresh
    @vite(['resources/js/app.tsx', "resources/js/Pages/{$page['component']}.tsx"])
</head>
<body class="font-sans antialiased">
    @inertia
</body>
</html>
