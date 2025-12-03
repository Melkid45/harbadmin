@extends('layouts.app')

@section('title', 'Harbstone — About Us')

@section('content')
{{-- Hero --}}
<section class="about">
    <div class="container">
        <div class="about__body">
            <div class="about-bread anim-bread">
                <a href="{{route('home')}}">Main</a>
                <span>/</span>
                About
            </div>
            <div class="about-info">
                <h1 class="main-title">{!! nl2br(e($about->title)) !!}</h1>
                <p class="anim-fade">
                    {{ $about->description }}
                </p>
            </div>
            <div class="about-attr anim-opacity">
                @foreach($about->attr as $item)
                <div class="item">
                    <div class="numbers">{{ $item['item_number'] }}</div>
                    <p>{{ $item['item_description'] }}</p>
                </div>
                @endforeach
            </div>
        </div>
    </div>
</section>
<section class="skills">
    <div class="container">
        <div class="skills__body">
            <div class="skills-main">
                <div class="skills-main-action anim-left">
                    <h2 class="">
                        {{ $skills->title }}
                    </h2>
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
                                stroke-linejoin="round" />
                            <path
                                d="M1 1.05884L17 1.05884L17 18"
                                stroke="#FEFEFE"
                                stroke-width="2" />
                        </svg>
                        Start Your Project
                    </button>
                </div>
                <div class="skills-main-list anim-right">
                    @foreach($skills->accordion as $item)
                    <div class="list-item {{ $loop->first ? 'current' : '' }}">
                        <div class="list-item-title">
                            <h3>{{ $item['item_title'] }}</h3>
                            <button>
                                <span></span>
                                <span></span>
                            </button>
                        </div>
                        <p class="list-item-description">
                            {{ $item['item_description'] }}
                        </p>
                    </div>
                    @endforeach
                </div>
            </div>
            <div class="skills-partners anim-opacity">
                @foreach($partners as $partner)
                @if ($partner->visible_about == 1)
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
</section>
<section class="founder">
    <div class="container">
        <div class="founder__body">
            <div class="founder-information">
                <h2 class="anim-fade">{{ $founder->title }}</h2>
                <div class="information-text anim-left">
                    <p>
                        {{ $founder->description }}
                    </p>
                    <div class="founder-signature">
                        <img src="{{ $founder->signature_url }}" alt="" />
                    </div>
                </div>
            </div>
            <img
                src="{{ $founder->photo_url }}"
                alt=""
                class="founder-img anim-opacity" />
        </div>
    </div>
</section>
<section class="team">
    <div class="container">
        <div class="team__body">
            <h2>Team</h2>
            <div
                class="splide team-splide"
                role="group"
                aria-label="Splide Basic HTML Example">
                <div class="splide__arrows team-arrows">
                    <button class="splide__arrow splide__arrow--prev">
                        <svg
                            width="19"
                            height="14"
                            viewBox="0 0 19 14"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M1 7H18M18 7L11.625 1M18 7L11.625 13"
                                stroke="white"
                                stroke-linecap="round"
                                stroke-linejoin="round" />
                        </svg>
                    </button>
                    <button class="splide__arrow splide__arrow--next">
                        <svg
                            width="19"
                            height="14"
                            viewBox="0 0 19 14"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M1 7H18M18 7L11.625 1M18 7L11.625 13"
                                stroke="white"
                                stroke-linecap="round"
                                stroke-linejoin="round" />
                        </svg>
                    </button>
                </div>
                <div class="splide__track">
                    <ul class="splide__list">
                        @foreach($team as $item)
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
                    <h2>Popular works</h2>
                </div>
            </div>
            <div class="works__body-frame">
                <div class="works-frame-sction current">
                    @include('app.components.works-list', ['works' => $works])
                </div>
                <a href="{{route('works')}}" class="see-all type-button">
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
                            stroke-linejoin="round" />
                        <path
                            d="M1.5 1.41187L25.0294 1.41187L25.0294 24.0001"
                            stroke="#242323"
                            stroke-width="2" />
                    </svg>
                    See all works
                </a>
            </div>
        </div>
    </div>
</section>
<section class="how-work">
    <div class="container">
        <div class="how-work__body">
            <h2 class="anim-fade">{{ $how->title }}</h2>
            <div class="how__body-frame">
                @foreach($how->list as $item)
                <div class="item anim-fade">
                    <h3>{{ $item['item_title'] }}</h3>
                    <p>
                        {{ $item['item_description'] }}
                    </p>
                </div>
                @endforeach
            </div>
        </div>
    </div>
</section>
@endsection