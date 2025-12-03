@extends('layouts.app')


@section('content')
    <section class="bread">
        <div class="container">
            <div class="bread__body anim-bread">
                <a href="{{route('home')}}">Main</a>
                <span>/</span>
                {{$eu->title}}
            </div>
        </div>
    </section>
    <section class="services-type">
        <div class="container">
            <div class="services-type__body">
                <div class="type-information">
                    <h1 class="main-title">{{$eu->title}}</h1>
                    <p class="anim-fade">
                        {{$eu->description}}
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
                    <a href="{{ route('works') }}">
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
    <section class="eu anim-works">
        <div class="container">
            <div class="eu__body">
                <h2>
                    {{$eu->title_about}}
                </h2>
                <div class="splide eu_sliders" role="group" aria-label="Splide Basic HTML Example">
                    <div class="splide__arrows">
                        <button class="splide__arrow splide__arrow--prev">
                            <svg width="18" height="13" viewBox="0 0 18 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M0.5 6.5H17.5M17.5 6.5L11.125 0.5M17.5 6.5L11.125 12.5" stroke="white" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </button>
                        <button class="splide__arrow splide__arrow--next">
                            <svg width="18" height="13" viewBox="0 0 18 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M0.5 6.5H17.5M17.5 6.5L11.125 0.5M17.5 6.5L11.125 12.5" stroke="white" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </button>
                    </div>
                    <div class="splide__track">
                        <ul class="splide__list">
                            @foreach($eu->about_element as $item)
                                @php
                                    $previews = $item['item_image'] ?? [];
                                    if (is_numeric($previews)) {
                                    $previews = [$previews];
                                    }
                                    if (!is_array($previews)) {
                                    $previews = [];
                                    }
                                    $firstPreview = !empty($previews) ? \Orchid\Attachment\Models\Attachment::find($previews[0])?->url() : null;
                                @endphp
                            <li class="splide__slide">
                                <p>{{$item['item_description']}}</p>
                                <img src="{{ $firstPreview }}" alt="">
                            </li>
                            @endforeach
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </section>
    <section class="our-services">
        <div class="container">
            <div class="our-services__body">
                <div class="our-services-frame anim-services">
                    @foreach($eu->logo_table as $child)
                        @php
                            $previews = $child['item_image'] ?? [];
                            if (is_numeric($previews)) {
                            $previews = [$previews];
                            }
                            if (!is_array($previews)) {
                            $previews = [];
                            }
                            $firstPreview = !empty($previews) ? \Orchid\Attachment\Models\Attachment::find($previews[0])?->url() : null;
                        @endphp
                        <div class="item our-services-item" data-video-playing="false">
                            <div class="item-description">
                                <div class="title">
                                    <h3 style="opacity: 1">{{$child['item_title']}}</h3>
                                    <p>
                                        {{$child['item_description']}}
                                    </p>
                                </div>
                            </div>
                            @if($firstPreview)
                                <img style="opacity: 1" class="preview-image" src="{{ $firstPreview }}" alt="" />
                            @endif
                        </div>
                    @endforeach
                </div>
            </div>
        </div>
    </section>
    <section class="celebrities">
        <div class="celebrities__body">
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