<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="canonical" href="{{ url()->current() }}">
    @php
        $currentSeo = $seoData ?? $seo ?? null;
    @endphp
    <!-- Main -->
    <meta name="description" content="{{ $currentSeo->meta_description ?? 'description default' }}">
    <meta name="keywords" content="{{ $currentSeo->meta_keywords ?? 'keywords default' }}">
    <meta name="author" content="Harbstone">
    <meta name="robots" content="index, follow">
    <!-- Open Graph -->
    <meta property="og:title" content="{{ $currentSeo->meta_title ?? 'Harbstone' }}">
    <meta property="og:description" content="{{ $currentSeo->og_description ?? $currentSeo->meta_description ?? 'Og description' }}">
    <meta property="og:type" content="website">
    <meta property="og:url" content="{{ url()->current() }}">
    <meta property="og:image" content="{{ $currentSeo->og_image_url ?? asset('/images/default-preview.jpg') }}">
    <meta property="og:site_name" content="Harbstone">
    <meta property="og:locale" content="ru_RU">
    <!-- Twitter Card -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="{{ $currentSeo->meta_title ?? 'Harbstone' }}">
    <meta name="twitter:description" content="{{ $currentSeo->og_description ?? $currentSeo->meta_description ?? 'Og description' }}">
    <meta name="twitter:image" content="{{ $currentSeo->og_image_url ?? asset('/images/default-preview.jpg') }}">
    <meta name="twitter:site" content="@yourusername">
    <title>{{ $currentSeo->meta_title ?? 'Harbstone' }}</title>
    {{-- Fonts и стили --}}
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=DM+Serif+Text:ital@0;1&family=Plus+Jakarta+Sans:wght@200..800&display=swap" rel="stylesheet" />
    <link rel="stylesheet" type="text/css" href="https://cdn.jsdelivr.net/npm/toastify-js/src/toastify.min.css">
    {{-- Favicon --}}
    <link rel="shortcut icon" href="{{ asset('fav.png') }}" type="image/x-icon" />
    {{-- Tailwind + Vite --}}
    @if (file_exists(public_path('build/manifest.json')) || file_exists(public_path('hot')))
    <link rel="stylesheet" href="{{ asset('build/assets/app-BHH8rdGj.css') }}">
    <link rel="stylesheet" href="{{ asset('build/assets/app-D2KJwwZk.css') }}">
        <link rel="stylesheet" href="{{ asset('build/assets/animated-show.css') }}">
    @endif
</head>

<body class="" data-barba="wrapper">
    {{-- Header --}}
    @include('partials.header')
    <div class="preloader">
        <div class="preloader__body">
            <span class="start-text"> Harbstone </span>
            <span class="last-text"> Harbstone </span>
        </div>
    </div>
    {{-- Контент --}}
    <main data-barba="container" data-barba-namespace="home">
        @yield('content')
    </main>

    {{-- Footer --}}
    @include('partials.footer')

    {{-- Scripts --}}
    <script src="https://unpkg.com/@popperjs/core@2"></script>
    <script src="https://unpkg.com/tippy.js@6"></script>
    <script src="{{ asset('build/assets/app-CMLp8El5.js') }}"></script>
        <script type="text/javascript" src="https://cdn.jsdelivr.net/npm/toastify-js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/jquery.inputmask/3.3.4/jquery.inputmask.bundle.min.js"></script>
</body>

</html>