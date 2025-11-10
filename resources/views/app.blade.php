<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-33XVWVJX0X"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'G-33XVWVJX0X');
</script>

    <title inertia>{{ config('app.name', 'Laravel') }}</title>

    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.bunny.net">
    <link href="https://fonts.bunny.net/css?family=figtree:400,500,600&display=swap" rel="stylesheet" />
    
    {{-- SEO Properties --}}
    <meta property="og:title" content="GC-DEM 2025 - Global Conference for Decarbonization of Energy and Materials">
    <meta name="description" content="GC-DEM 2025 is a premier global conference focused on sustainable energy and material decarbonization, bringing together experts to share innovations, research, and policies for a greener future.">
    <meta property="og:description" content="GC-DEM 2025 is a premier global conference focused on sustainable energy and material decarbonization, bringing together experts to share innovations, research, and policies for a greener future.">
    <meta name="keywords" content="GC-DEM 2025, decarbonization, energy transition, sustainable materials, renewable energy, climate change, carbon neutrality, green technology, circular economy, energy storage, hydrogen solutions">
    <meta property="og:image" content="https://www.gcdem2025.com/image/seo.png">
    <meta property="og:type" content="website">
    <meta property="og:url" content="https://www.gcdem2025.com">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="GC-DEM 2025 - Global Conference for Decarbonization of Energy and Materials">
    <meta name="twitter:description" content="Join GC-DEM 2025 to explore cutting-edge advancements in decarbonization, renewable energy, and sustainable materials, featuring global experts and industry leaders.">
    <meta name="twitter:image" content="https://www.gcdem2025.com/image/seo.png">
    


    <!-- Scripts -->
    @routes
    @viteReactRefresh
    @vite(['resources/js/app.tsx', "resources/js/Pages/{$page['component']}.tsx"])
    @inertiaHead
</head>

<body class="font-sans antialiased">
    @inertia
</body>

</html>
