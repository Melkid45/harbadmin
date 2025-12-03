@extends('layouts.app')

@section('title', 'Harbstone — Service')

@section('content')
<section class="bread">
    <div class="container">
        <div class="bread__body anim-bread">
            <a href="{{route('home')}}">Main</a>
            <span>/</span>
            <a href="{{route('services')}}">Services</a>
            <span>/</span>
            {{ $services->title }}
        </div>
    </div>
</section>
<section class="services-type">
    <div class="container">
        <div class="services-type__body">
            <div class="type-information">
                <h1 class="main-title">{{ $services->title }}</h1>
                <p class="anim-fade">
                    {{ $services->description }}
                </p>
            </div>
            <div class="type-action anim-fade">
                <a href="#" class="order-open">
                    <svg width="18" height="19" viewBox="0 0 18 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0.999999 18L17 1.05884" stroke="#FEFEFE" stroke-width="2" stroke-linejoin="round" />
                        <path d="M1 1.05884L17 1.05884L17 18" stroke="#FEFEFE" stroke-width="2" />
                    </svg>

                    Start Your Project
                </a>
                <a href="{{ route('works', ['main_category' => $services->title]) }}">
                    <svg width="18" height="19" viewBox="0 0 18 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0.999999 18L17 1.05884" stroke="#242323" stroke-width="2" stroke-linejoin="round" />
                        <path d="M1 1.05884L17 1.05884L17 18" stroke="#242323" stroke-width="2" />
                    </svg>
                    See Real Results
                </a>
            </div>
        </div>
    </div>
</section>
<section class="our-services">
    <div class="container">
        <div class="our-services__body">
            <div class="our-services-frame anim-services">
                @foreach($services->children as $child)
                @php
                $previews = $child['item_preview'] ?? [];
                if (is_numeric($previews)) {
                $previews = [$previews];
                }
                if (!is_array($previews)) {
                $previews = [];
                }

                $firstPreview = !empty($previews) ? \Orchid\Attachment\Models\Attachment::find($previews[0])?->url() : null;
                $secondPreview = !empty($previews) && count($previews) > 1 ? \Orchid\Attachment\Models\Attachment::find($previews[1])?->url() : null;
                @endphp
                <a href="{{ route('works', ['main_category' => $services->title, 'sub_category' => $child['item_title']]) }}" class="item our-services-item" data-video-playing="false">
                    <div class="item-description">
                        <div class="title">
                            <h3>{{$child['item_title']}}</h3>
                            <p>
                                {{$child['item_description']}}
                            </p>
                        </div>
                        <div class="button">
                            <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M0.999999 18L17.9412 1.05884" stroke="#FEFEFE" stroke-width="2" stroke-linejoin="round" />
                                <path d="M1 1.05884L17.9412 1.05884L17.9412 18" stroke="#FEFEFE" stroke-width="2" />
                            </svg>
                            View projects
                        </div>
                    </div>
                    @if($firstPreview && $secondPreview)
                    <img class="preview-image" src="{{ $firstPreview }}" alt="" />
                    <img class="preview-image-after" src="{{ $secondPreview }}" alt="" />
                    @else
                    <video playsinline webkit-playsinline class="services-video" loop muted>
                        <source data-src="{{ $child['item_video_url'] }}" type="video/webm" />
                    </video>
                    <img class="preview-image" src="{{ $firstPreview }}" alt="" />
                    @endif
                </a>
                @endforeach
            </div>
        </div>
    </div>
</section>
<section class="works">
    <div class="container">
        <div class="works__body">
            <div class="works__body-information">
                <div class="title anim-fade">
                    <h2>Works</h2>
                </div>
                <div class="works__body-information-choose type-choose anim-right" id="sub-filter">
                    @php
                    $categoriesName = $categories->keyBy('name');
                    $currentSubs = $categoriesName[$services->title]->subcategories ?? [];
                    @endphp
                    @foreach($currentSubs as $sub)
                    <button class="filter-sub" data-sub="{{ $sub['title'] }}">{{ $sub['title'] }}</button>
                    @endforeach
                </div>
            </div>
            <div class="works__body-frame">
                <div class="works-frame-sction current project-wrap" id="works-container">
                    @include('app.components.works-list', ['works' => $works])
                </div>
                <a href="{{route('works')}}" class="see-all type-button anim-fade">
                    <svg width="27" height="25" viewBox="0 0 27 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1.5 24.0001L25.0294 1.41187" stroke="#242323" stroke-width="2" stroke-linejoin="round" />
                        <path d="M1.5 1.41187L25.0294 1.41187L25.0294 24.0001" stroke="#242323" stroke-width="2" />
                    </svg>
                    See all works
                </a>
            </div>
        </div>
    </div>
</section>
<section class="celebrities">
    <div class="celebrities__body">
        <h2 class="anim-fade">Celebrities</h2>
        <div class="celebrities__body-frame">
            <div class="splide celebrities-splide" role="group" aria-label="Splide Basic HTML Example">
                <div class="splide__track">
                    <ul class="splide__list">
                        @include('app.components.celebrities-list', ['celebrities' => $celebrities])
                    </ul>
                </div>
            </div>
        </div>
        <div class="celebrities__body-together">
            <h2 class="anim-fade">
                {{ $together->title }}
            </h2>
            <div class="celebrities-together-information">
                @foreach($together->list_elements as $item)
                <p class="anim-fade">
                    {{ $item['description'] }}
                </p>
                @endforeach

            </div>
        </div>
    </div>
</section>


@endsection

<script>
    const mainCategory = @json($services -> title);
    console.log(mainCategory);
    document.addEventListener('DOMContentLoaded', () => {

        const container = document.getElementById('works-container');
        const buttons = document.querySelectorAll('#sub-filter button');
        let subCategory = null; // null означает "все подкатегории"

        function initVideosForItem(item) {
            const video = item.querySelector('video');
            const firstImage = item.querySelector('.preview-image');
            const secondImage = item.querySelector('.preview-image-after');

            const hasVideo = video !== null;
            const hasSecondImage = secondImage !== null;

            // Видео логика
            if (hasVideo) {
                const source = video.querySelector('source');
                const src = source?.dataset.src || source?.src;
                if (src) {
                    video.src = src;
                    video.load();
                    video.muted = true;
                    video.playsInline = true;
                    video.loop = true;
                }

                video.style.opacity = '0';
                if (firstImage) firstImage.style.opacity = '1';
                if (secondImage) secondImage.style.opacity = '0';

                const playVideo = () => {
                    video.play().then(() => {
                        video.style.opacity = '1';
                        if (firstImage) firstImage.style.opacity = '0';
                        if (secondImage) secondImage.style.opacity = '0';
                    }).catch(() => {});
                };

                const pauseVideo = () => {
                    video.pause();
                    video.currentTime = 0;
                    video.style.opacity = '0';
                    if (firstImage) firstImage.style.opacity = '1';
                    if (secondImage) secondImage.style.opacity = '0';
                };

                item.addEventListener('mouseenter', playVideo);
                item.addEventListener('mouseleave', pauseVideo);
            }
            // Логика для двух изображений
            else if (hasSecondImage) {
                // Изначально показываем только первое изображение
                if (firstImage) firstImage.style.opacity = '1';
                if (secondImage) secondImage.style.opacity = '0';

                const showSecondImage = () => {
                    if (firstImage) firstImage.style.opacity = '0';
                    if (secondImage) secondImage.style.opacity = '1';
                };

                const showFirstImage = () => {
                    if (firstImage) firstImage.style.opacity = '1';
                    if (secondImage) secondImage.style.opacity = '0';
                };

                item.addEventListener('mouseenter', showSecondImage);
                item.addEventListener('mouseleave', showFirstImage);
            }
            // Для одного изображения ничего не делаем
        }

        document.querySelectorAll('.work, .our-services-item').forEach(initVideosForItem);

        function updateWorks() {
            if (!mainCategory) return;

            // Строим URL с параметрами
            const params = new URLSearchParams();
            params.append('main_category', mainCategory);

            // Добавляем sub_category только если он не null
            if (subCategory) {
                params.append('sub_category', subCategory);
            }

            fetch(`/works?${params.toString()}`, {
                headers: {
                    'X-Requested-With': 'XMLHttpRequest'
                }
            })
                .then(res => res.text())
                .then(html => {
                    container.innerHTML = html;
                    container.querySelectorAll('.work, .our-services-item').forEach(initVideosForItem);
                    const items = container.querySelectorAll('.work, .project-wrap .item, .services-frame-item, .our-services-item');
                    items.forEach((item) => {
                        item.style.opacity = '0';
                        item.style.transform = 'translate(0% , 10%)';
                        item.style.transition = 'all 0.5s ease';
                        item.style.transformOrigin = 'center center';
                    });

                    void container.offsetHeight;

                    items.forEach((item) => {
                        item.style.opacity = '1';
                        item.style.transform = 'translate(0%,0%)';
                    });
                });
        }

        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                buttons.forEach(b => b.classList.remove('current'));
                btn.classList.add('current');

                subCategory = btn.dataset.sub;
                updateWorks();
            });
        });

        // При загрузке страницы сразу вызываем updateWorks, чтобы показать работы главной категории
        updateWorks();

    });
</script>