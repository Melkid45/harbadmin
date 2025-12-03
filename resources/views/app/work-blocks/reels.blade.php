<div class="video-reels__body">
    <div class="reels-preview">
{{--        @if($firstPreview && $secondPreview)--}}
{{--        <img class="preview-image-after" src="{{ $secondPreview }}" alt="{{ $work->title }}" />--}}
{{--        <img class="preview-image" src="{{ $firstPreview }}" alt="{{ $work->title }}" />--}}
{{--        @else--}}
{{--        <video playsinline webkit-playsinline class="preview-video" loop muted>--}}
{{--            <source data-src="{{ $work->video_url }}" type="video/mp4">--}}
{{--        </video>--}}
{{--        <img class="preview-image" src="{{ $firstPreview }}" alt="{{ $work->title }}" />--}}
{{--        @endif--}}
        {{-- Просто извлекаем ID из URL прямо в data-атрибуте --}}
        @if(isset($block->content['vimeo_frame']))
            @php
                $vimeoUrl = $block->content['vimeo_frame'];
                // Быстрое извлечение ID - берем последние цифры из URL
                preg_match('/\d+/', $vimeoUrl, $matches);
                $vimeoId = $matches[0] ?? '';
            @endphp

            @if($vimeoId)
                <div class="anim-opacity" id="vimeo-player-{{ $work->id }}-{{ $block->id }}" data-vimeo-id="{{ $vimeoId }}"></div>
            @endif
        @endif
    </div>
</div>