@extends('layouts.app')

@section('title', 'Harbstone — Digital. Precise. In-house.')

@section('content')
    <section class="hero-block">
        <div class="container">
            <div class="hero-block__body">
                <div class="hero-block-information">
                    <h1 class="main-title">
                        {!! nl2br(e($hero->title)) !!}
                    </h1>
                    <p class=" anim-fade">
                        {{ $hero->description }}
                    </p>
                </div>
                <div class="hero-block-action  anim-fade">
                    <button class="order-open">
                        <svg
                                width="18"
                                height="19"
                                viewBox="0 0 18 19"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg">
                            <path
                                    d="M0.999999 18L17 1.05884"
                                    stroke="#FEFEFE"
                                    stroke-width="2"
                                    stroke-linejoin="round"/>
                            <path
                                    d="M1 1.05884L17 1.05884L17 18"
                                    stroke="#FEFEFE"
                                    stroke-width="2"/>
                        </svg>
                        Start Your Project
                    </button>
                    <a href="{{ route('works') }}">
                        <svg
                                width="18"
                                height="19"
                                viewBox="0 0 18 19"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg">
                            <path
                                    d="M0.999999 18L17 1.05884"
                                    stroke="#242323"
                                    stroke-width="2"
                                    stroke-linejoin="round"/>
                            <path
                                    d="M1 1.05884L17 1.05884L17 18"
                                    stroke="#242323"
                                    stroke-width="2"/>
                        </svg>
                        See Real Results
                    </a>
                </div>
            </div>
        </div>
    </section>
    <section class="showreel">
        <div class="showreel__body">
            <div class="showreel__body-wrap">
                <video
                        playsinline
                        webkit-playsinline
                        class="showreel__body-video anim-works"
                        preload="auto"
                        loop
                        muted
                        autoplay
                        playsinline>
                    <source
                            src="{{ $hero->video_url }}"
                            type="video/webm"/>
                </video>
            </div>
            <div class="showreel__body-strokes">
                <div class="showreel__body-partners anim-fade" id="marqueeContainer">
                    <div class="showreel-partners-stroke">
                        @foreach($partners as $partner)
                            @if ($partner->visible_home == 1)
                                @if($partner->link)
                                    <a href="{{$partner->link}}">
                                        <img src="{{ $partner->logo_url }}" alt="{{ $partner->name }}">
                                    </a>
                                @else
                                    <img src="{{ $partner->logo_url }}" alt="{{ $partner->name }}">
                                @endif
                            @endif
                        @endforeach
                    </div>
                    <div class="showreel-partners-stroke">
                        @foreach($partners as $partner)
                            @if ($partner->visible_home == 1)
                                @if($partner->link)
                                    <a href="{{$partner->link}}">
                                        <img src="{{ $partner->logo_url }}" alt="{{ $partner->name }}">
                                    </a>
                                @else
                                    <img src="{{ $partner->logo_url }}" alt="{{ $partner->name }}">
                                @endif
                            @endif
                        @endforeach
                    </div>
                </div>
            </div>
        </div>
    </section>
    <section class="works">
        <div class="container">
            <div class="works__body">
                <div class="works__body-information">
                    <div class="title">
                        <h2 class=" anim-fade">{{ $works_content->title }}</h2>
                        <p class=" anim-fade">
                            {{ $works_content->description }}
                        </p>
                    </div>
                    <div class="works__body-information-choose">
                        @foreach($categories as $category)
                            <a href="{{ route('works', ['main_category' => $category->name]) }}" class="anim-delay">
                                {{ $category->name }}
                            </a>
                        @endforeach
                    </div>
                </div>
                <div class="works__body-frame">
                    <div class="works-frame-sction default-works" id="works-container">
                        @php
                        $class = 'anim-fade';
                        @endphp
                        @include('app.components.works-list', ['works' => $works, 'class' => $class])
                    </div>
                    <a href="{{route('works')}}" class="see-all type-button anim-btn">
                        <svg
                                width="27"
                                height="25"
                                viewBox="0 0 27 25"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg">
                            <path
                                    d="M1.5 24.0001L25.0294 1.41187"
                                    stroke="#242323"
                                    stroke-width="2"
                                    stroke-linejoin="round"/>
                            <path
                                    d="M1.5 1.41187L25.0294 1.41187L25.0294 24.0001"
                                    stroke="#242323"
                                    stroke-width="2"/>
                        </svg>
                        See all works
                    </a>
                </div>
            </div>
        </div>
    </section>
    <section class="services">
        <div class="container">
            <div class="services__body">
                <div class="title">
                    <h3 class="base-title  anim-fade">{{ $services_content->title }}</h3>
                    <p class=" anim-fade">
                        {{ $services_content->description }}
                    </p>
                </div>
                <div class="services__body-frame">
                    @include('app.components.services-list', ['works' => $services])
                </div>
            </div>
        </div>
    </section>
    <section class="celebrities">
        <div class="celebrities__body">
            <h2 class=" anim-fade">Celebrities</h2>
            <div class="celebrities__body-frame">
                <div
                        class="splide celebrities-splide"
                        role="group"
                        aria-label="Splide Basic HTML Example">
                    <div class="splide__track">
                        <ul class="splide__list">
                            @include('app.components.celebrities-list', ['celebrities' => $celebrities])
                        </ul>
                    </div>
                </div>
            </div>
            <div class="celebrities__body-together">
                <h2 class=" anim-fade">
                    {{ $together->title }}
                </h2>
                <div class="celebrities-together-information">
                    @foreach($together->list_elements as $item)
                        <p class=" anim-fade">
                            {{ $item['description'] }}
                        </p>
                    @endforeach
                </div>
            </div>
        </div>
    </section>
@endsection