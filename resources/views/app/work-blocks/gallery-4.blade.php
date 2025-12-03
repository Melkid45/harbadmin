<section class="block gallery-4">
    <div class="gallery-grid">
        @foreach($block->content['images'] ?? [] as $imageId)

        @endforeach
    </div>
</section>
<div class="design__body-grid">
    @foreach($block->content['images'] as $imageId)
    <div class="transform-item item anim-opacity">
        @php $url = \Orchid\Attachment\Models\Attachment::find($imageId)->url ?? '' @endphp
        @if($url)<img src="{{ url($url) }}">@endif
    </div>
    @endforeach
</div>