<div class="design__body-idea">
    <div class="idea-text anim-fade">
        <h2>{{ $block->content['title'] ?? '' }}</h2>
        <p>{{ $block->content['description'] }}</p>
    </div>
    <div class="idea-grid">
        @foreach($block->content['images'] as $imageId)
        <div class="item transform-item anim-opacity">
            @php $url = \Orchid\Attachment\Models\Attachment::find($imageId)->url ?? '' @endphp
            @if($url)<img src="{{ url($url) }}">@endif
        </div>
        @endforeach
    </div>
</div>