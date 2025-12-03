
@foreach($works as $work)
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
<a href="{{ route('works.show', $work->title) }}" class="item work anim-work" data-video-playing="false">
    <div class="preview work-preview">
        @if($firstPreview && $secondPreview)
        <img class="preview-image-after" src="{{ $secondPreview }}" alt="{{ $work->title }}">
        <img class="preview-image" src="{{ $firstPreview }}" alt="{{ $work->title }}">
        @else
        <img class="preview-image" src="{{ $firstPreview }}" alt="{{ $work->title }}">
        @if($work->video_url)
        <video playsinline webkit-playsinline class="preview-video" loop muted>
            <source data-src="{{ $work->video_url }}" type="video/webm">
        </video>
        @endif
        @endif
{{--        <button class="preview-watch work-preview-play">Watch now</button>--}}
    </div>
    <div class="item-info work-information">
        <h3>{{ $work->title }}</h3>
        <p>{{ $work->description }}</p>
    </div>
</a>
@endforeach
