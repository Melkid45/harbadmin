@extends('layouts.app')

@section('content')

@php
$previews = $work->preview ?? [];
if (is_numeric($previews)) {
$previews = [$previews];
}
if (!is_array($previews)) {
$previews = [];
}

$firstPreview = !empty($previews) ? \Orchid\Attachment\Models\Attachment::find($previews[0])?->url() : null;
$secondPreview = !empty($previews) && count($previews) > 1 ? \Orchid\Attachment\Models\Attachment::find($previews[1])?->url() : null;
@endphp

<section class="bread">
    <div class="container">
        <div class="bread__body anim-bread">
            <a href="{{route('home')}}">Main</a>
            <span>/</span>
            <a href="{{route('works')}}">Works</a>
            <span>/</span>
            {{ $work->title }}
        </div>
    </div>
</section>

<section class="project-information">
    <div class="container">
        <div class="project-information__body">
            <div class="information-frame">
                <div class="title">
                    @if($work->title)
                    <h1 class="main-title">{{ $work->title }}</h1>
                    @endif
                    @if($work->description)
                    <p class="anim-fade">
                        {{ $work->description }}
                    </p>
                    @endif
                </div>
                <div class="information-main">
                    @if ($work->industry)
                    <div class="item anim-fade">
                        <p>Industry:</p>
                        <span>{{ $work->industry }}</span>
                    </div>
                    @endif
                    @if($work->celebrity)
                    <div class="item anim-fade">
                        <p>Celebrity:</p>
                        <span>{{ $work->celebrity }}</span>
                    </div>
                    @endif
                    @if($work->project_link && $work->project_link_type)
                    <div class="item anim-fade">
                        <p>Project link:</p>
                        <a target="_blank" class="item-link" href="{{ $work->project_link }}">{{$work->project_link_type}}</a>
                    </div>
                    @endif
                    <div class="item anim-fade">
                        <p>Services:</p>
                        <div class="tags">
                            @foreach($work->main_category as $mainCatName)
                                @php
                                    $mainCategoryModel = \App\Models\WorkCategory::where('name', $mainCatName)->first();
                                @endphp
                                @if($mainCategoryModel && $mainCategoryModel->subcategories)
                                    @foreach($work->sub_category as $subCatName)
                                        @php
                                            $validSubcategoryTitles = collect($mainCategoryModel->subcategories)
                                                ->pluck('title')
                                                ->toArray();
                                        @endphp
                                        @if(in_array($subCatName, $validSubcategoryTitles))
                                            <a href="{{ route('works', ['main_category' => $mainCatName, 'sub_category' => $subCatName]) }}">
                                                {{ $subCatName }}
                                            </a>
                                        @endif
                                    @endforeach
                                @endif
                            @endforeach
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<section class="project-design">
    <div class="container">
        <div class="project-design__body">
            @if($work->blocks && $work->blocks->count() > 0)
            @foreach($work->blocks->sortBy('order') as $currentBlock)
            @includeIf('app.work-blocks.' . $currentBlock->type, ['block' => $currentBlock])
            @endforeach
            @endif
        </div>
    </div>
</section>
<section class="team">
    <div class="container">
        <div class="team__body">
            <h2 class="anim-fade">Team</h2>
            <div class="splide team-splide" role="group" aria-label="Splide Basic HTML Example">
                <div class="splide__arrows team-arrows">
                    <button class="splide__arrow splide__arrow--prev">
                        <svg width="19" height="14" viewBox="0 0 19 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M1 7H18M18 7L11.625 1M18 7L11.625 13" stroke="white" stroke-linecap="round"
                                stroke-linejoin="round" />
                        </svg>
                    </button>
                    <button class="splide__arrow splide__arrow--next">
                        <svg width="19" height="14" viewBox="0 0 19 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M1 7H18M18 7L11.625 1M18 7L11.625 13" stroke="white" stroke-linecap="round"
                                stroke-linejoin="round" />
                        </svg>
                    </button>
                </div>
                <div class="splide__track">
                    <ul class="splide__list">
                        @foreach($teams as $item)
                        <li class="splide__slide team_slide">
                            <img src="{{$item->photo_url}}" alt="" />
                            <div class="splide-namejob">
                                <span>{{$item->name}}</span>
                                <p>{{$item->job}}</p>
                            </div>
                        </li>
                        @endforeach
                    </ul>
                </div>
            </div>
        </div>
    </div>
</section>
<section class="works">
    <div class="container">
        <div class="works__body">
            <div class="works__body-information">
                <div class="title anim-fade">
                    <h2>Explore more</h2>
                </div>
            </div>
            <div class="works__body-frame explore">
                <div class="works-frame-sction current">
                    @foreach($works as $item)
                    <a href="{{route('works.show', $item->title)}}" class="work transform-item anim-fade" data-video-playing="false">
                        <div class="work-preview">
                            <img class="preview-image" src="{{$item->preview_url}}" alt="" />
                            <video preload="none" playsinline webkit-playsinline class="preview-video" loop muted>
                                <source data-src="{{$item->video_url}}" type="video/webm" />
                            </video>
                            <button class="work-preview-play">
                                <svg width="11" height="13" viewBox="0 0 11 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M0 11.2679V1.77296C0 0.994204 0.85084 0.514306 1.5173 0.917161L9.55152 5.77359C10.2027 6.1672 10.1932 7.11497 9.53422 7.49542L1.5 12.134C0.833333 12.5189 0 12.0377 0 11.2679Z"
                                        fill="#FEFEFE" />
                                </svg>
                                Watch now
                            </button>
                            <div class="work-information">
                                <h3>{{$item->title}}</h3>
                                <p>
                                    {{$item->description}}
                                </p>
                            </div>
                        </div>
                    </a>
                    @endforeach
                </div>
            </div>
        </div>
    </div>
</section>
<section class="share">
    <div class="container">
        <div class="share__body">
            <h2 class="anim-fade">Share in</h2>
            <div class="share__body-action anim-delay">
                @php
                $currentUrl = url()->current();
                $encodedUrl = urlencode($currentUrl);
                $encodedTitle = urlencode($work->title);
                $encodedDescription = urlencode($work->description ?? '');
                @endphp

                <a href="https://www.facebook.com/sharer/sharer.php?u={{ $encodedUrl }}" target="_blank" rel="noopener">
                    <svg width="18" height="19" viewBox="0 0 18 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0.999999 17.9998L17 1.05859" stroke="#242323" stroke-width="1.5" stroke-linejoin="round" />
                        <path d="M1 1.05859L17 1.05859L17 17.9998" stroke="#242323" stroke-width="1.5" />
                    </svg>
                    Facebook
                </a>

                <a href="https://twitter.com/intent/tweet?url={{ $encodedUrl }}&text={{ $encodedTitle }}" target="_blank" rel="noopener">
                    <svg width="18" height="19" viewBox="0 0 18 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0.999999 17.9998L17 1.05859" stroke="#242323" stroke-width="1.5" stroke-linejoin="round" />
                        <path d="M1 1.05859L17 1.05859L17 17.9998" stroke="#242323" stroke-width="1.5" />
                    </svg>
                    X (Twitter)
                </a>

                <a href="https://www.linkedin.com/sharing/share-offsite/?url={{ $encodedUrl }}" target="_blank" rel="noopener">
                    <svg width="18" height="19" viewBox="0 0 18 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0.999999 17.9998L17 1.05859" stroke="#242323" stroke-width="1.5" stroke-linejoin="round" />
                        <path d="M1 1.05859L17 1.05859L17 17.9998" stroke="#242323" stroke-width="1.5" />
                    </svg>
                    LinkedIn
                </a>

                <a href="https://t.me/share/url?url={{ $encodedUrl }}&text={{ $encodedTitle }}" target="_blank" rel="noopener">
                    <svg width="18" height="19" viewBox="0 0 18 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0.999999 17.9998L17 1.05859" stroke="#242323" stroke-width="1.5" stroke-linejoin="round" />
                        <path d="M1 1.05859L17 1.05859L17 17.9998" stroke="#242323" stroke-width="1.5" />
                    </svg>
                    Telegram
                </a>
            </div>
        </div>
    </div>
</section>
<script src="https://player.vimeo.com/api/player.js"></script>
<script>
    function initializeVimeoPlayers() {
        const vimeoPlayers = document.querySelectorAll('[data-vimeo-id]');
        console.log('Found Vimeo players:', vimeoPlayers.length);

        vimeoPlayers.forEach(function(playerElement, index) {
            if (!playerElement) {
                console.warn('Player element is null');
                return;
            }

            const vimeoId = playerElement.getAttribute('data-vimeo-id');
            if (!vimeoId || !/^\d+$/.test(vimeoId)) {
                console.warn('Invalid Vimeo ID:', vimeoId);
                return;
            }

            // Проверяем, не инициализирован ли уже этот элемент
            if (playerElement.hasAttribute('data-vimeo-initialized')) {
                console.log('Player already initialized:', vimeoId);
                return;
            }

            // Помечаем как инициализированный
            playerElement.setAttribute('data-vimeo-initialized', 'true');

            console.log('Initializing Vimeo player:', vimeoId);
            createVimeoIframe(playerElement, vimeoId);
        });
    }

    function createVimeoIframe(playerElement, vimeoId) {
        // Очищаем контейнер
        playerElement.innerHTML = '';

        // Добавляем класс для стилизации
        playerElement.classList.add('vimeo-container');

        // Параметры для максимального автовоспроизведения
        const params = new URLSearchParams({
            autoplay: '1',
            muted: '1',
            loop: '1',
            controls: '0',
            background: '1',
            playsinline: '1',
            byline: '0',
            title: '0',
            portrait: '0',
            dnt: '1',
            quality: '1080p'
        });

        const iframeUrl = `https://player.vimeo.com/video/${vimeoId}?${params.toString()}`;

        const iframe = document.createElement('iframe');
        iframe.src = iframeUrl;
        iframe.loading = 'eager';
        iframe.allow = 'autoplay; fullscreen; picture-in-picture';
        iframe.allowFullscreen = true;

        // CSS стили для iframe
        Object.assign(iframe.style, {
            width: '100%',
            height: '100%',
            border: '0',
            display: 'block',
            pointerEvents: 'none',
            backgroundColor: '#000'
        });

        playerElement.appendChild(iframe);

        // Добавляем стили если их еще нет
        injectVimeoStyles();

        // Принудительная перезагрузка через секунду на всякий случай
        setTimeout(() => {
            iframe.src = iframeUrl + '&t=' + Date.now();
        }, 1000);
    }

    function injectVimeoStyles() {
        const styleId = 'vimeo-global-styles';
        if (document.getElementById(styleId)) return;

        const style = document.createElement('style');
        style.id = styleId;
        style.textContent = `
        .vimeo-container {
            position: relative;
            width: 100%;
            height: 0;
            padding-bottom: 56.25%;
            overflow: hidden;
            background: #000;
        }

        .vimeo-container iframe {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
        }

        .vimeo-container .vp-controls,
        .vimeo-container .vp-panel,
        .vimeo-container .vp-watermark,
        .vimeo-container [class*="control"],
        .vimeo-container [class*="button"] {
            display: none !important;
            opacity: 0 !important;
            visibility: hidden !important;
            pointer-events: none !important;
        }
    `;

        document.head.appendChild(style);
    }

    // Множественные точки входа для надежности
    function initVimeo() {
        console.log('Initializing Vimeo players...');
        initializeVimeoPlayers();
    }

    // 1. При полной загрузке DOM
    document.addEventListener('DOMContentLoaded', initVimeo);

    // 2. При полной загрузке страницы
    window.addEventListener('load', initVimeo);

    // 3. При изменении DOM (для SPA/Orchid)
    if (typeof MutationObserver !== 'undefined') {
        const observer = new MutationObserver(function(mutations) {
            mutations.forEach(function(mutation) {
                if (mutation.type === 'childList') {
                    // Проверяем, есть ли новые vimeo плееры
                    const newVimeoPlayers = document.querySelectorAll('[data-vimeo-id]:not([data-vimeo-initialized])');
                    if (newVimeoPlayers.length > 0) {
                        console.log('New Vimeo players detected:', newVimeoPlayers.length);
                        initializeVimeoPlayers();
                    }
                }
            });
        });

        // Начинаем наблюдение когда DOM готов
        document.addEventListener('DOMContentLoaded', function() {
            observer.observe(document.body, {
                childList: true,
                subtree: true
            });
        });
    }

    // 4. Ручной вызов через несколько секунд на всякий случай
    setTimeout(initVimeo, 2000);
    setTimeout(initVimeo, 5000);

    // 5. Делаем функцию глобальной для ручного вызова
    window.initVimeoPlayers = initVimeo;
</script>
    <style>
        .reels-preview div{
            width: 100%;
            height: 100%;
        }
        .reels-preview div iframe {
            width: 100%;
            height: 100%;
        }
    </style>
@endsection