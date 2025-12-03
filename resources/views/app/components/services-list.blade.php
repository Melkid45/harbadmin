@foreach($services as $service)
    @php
        $previews = $service->preview ?? [];
        if (is_numeric($previews)) {
            $previews = [$previews];
        }
        if (!is_array($previews)) {
            $previews = [];
        }

        $firstPreview = !empty($previews) ? \Orchid\Attachment\Models\Attachment::find($previews[0])?->url() : null;
        $secondPreview = !empty($previews) && count($previews) > 1 ? \Orchid\Attachment\Models\Attachment::find($previews[1])?->url() : null;
    @endphp
    <div class="services-frame-item anim-opacity"  data-video-playing="false">
        <a class="wrap-link" href="{{ route('services.show', $service->title) }}"></a>
        <div class="information">
            <div class="information-wrap">
                <h3>{{ $service->title }}</h3>
                <p>
                    {{ $service->description }}
                </p>
            </div>
            <div class="information-tags">
                @foreach($service->children as $item)
                    <a class="information-tags-tag {{ $loop->first ? 'current' : '' }}" href="{{ route('works', ['main_category' => $service->title, 'sub_category' => $item['item_title']]) }}">
                        {{ $item['item_title'] }}
                    </a>
                @endforeach
            </div>
        </div>
        @if($firstPreview && $secondPreview)
            <img class="preview-image-after" src="{{ $secondPreview }}" alt=""/>
            <img class="preview-image" src="{{ $firstPreview }}" alt=""/>
        @else
            <video
                    preload="none"
                    playsinline
                    webkit-playsinline
                    class="services-video"
                    loop
                    muted>
                <source
                        data-src="{{ $service->video_url }}"
                        type="video/webm"/>
            </video>
            <img class="preview-image" src="{{ $firstPreview }}" alt=""/>
        @endif
    </div>
@endforeach