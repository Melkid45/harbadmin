<div class="backstage__body project__design-backstage">
    <h2>{{ $block->content['title'] ?? '' }}</h2>
    <div class="backstage__body-frame">
        @foreach($block->content['images'] ?? [] as $imageId)
        @php $url = \Orchid\Attachment\Models\Attachment::find($imageId)->url ?? '' @endphp
        @if($url)
        <div class="backstage-item transform-item anim-opacity">
            <img src="{{ url($url) }}">
        </div>
        @endif
        @endforeach
    </div>
</div>