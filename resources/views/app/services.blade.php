@extends('layouts.app')

@section('title', 'Harbstone — Services')

@section('content')

<section class="bread">
    <div class="container">
        <div class="bread__body anim-bread">
            <a href="{{route('home')}}">Main</a>
            <span>/</span>
            {{ $services_content->title }}
        </div>
    </div>
</section>
<section class="services">
    <div class="container">
        <div class="services__body">
            <div class="title">
                <h2 class="main-title">{{ $services_content->title }}</h2>
                <p class="anim-fade">
                    {{ $services_content->description }}
                </p>
            </div>
            <div class="services__body-frame anim-services">
                @include('app.components.services-list', ['services' => $services])
            </div>
        </div>
    </div>
</section>
<section class="works pad">
    <div class="container">
        <div class="works__body">
            <div class="works__body-information">
                <div class="title anim-fade">
                    <h2>Popular works</h2>
                </div>
            </div>
            <div class="works__body-frame">
                <div class="works-frame-sction current">
                    @foreach($works as $item)
                    <a
                        href="{{ route('works.show', $item->title) }}"
                        class="work transform-item anim-fade"
                        data-video-playing="false">
                        <div class="work-preview">
                            <img
                                class="preview-image"
                                src="{{$item->preview_url}}"
                                alt="{{$item->title}}" />
                            <video
                                preload="none"
                                playsinline
                                webkit-playsinline
                                class="preview-video"
                                loop
                                muted>
                                <source
                                    data-src="{{$item->video_url}}"
                                    type="video/webm" />
                            </video>
                            <button class="work-preview-play">
                                <svg
                                    width="11"
                                    height="13"
                                    viewBox="0 0 11 13"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M0 11.2679V1.77296C0 0.994204 0.85084 0.514306 1.5173 0.917161L9.55152 5.77359C10.2027 6.1672 10.1932 7.11497 9.53422 7.49542L1.5 12.134C0.833333 12.5189 0 12.0377 0 11.2679Z"
                                        fill="#FEFEFE" />
                                </svg>
                                Watch now
                            </button>
                        </div>
                        <div class="work-information">
                            <h3>{{$item->title}}</h3>
                            <p>
                                {{$item->description}}
                            </p>
                        </div>
                    </a>
                    @endforeach
                </div>
                <a href="{{route('works')}}" class="see-all type-button">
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
@endsection