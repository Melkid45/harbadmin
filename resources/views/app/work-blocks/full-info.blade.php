<div class="design__body-about">
    @if(!empty(trim($block->content['title'] ?? '')) || !empty(trim($block->content['description'] ?? '')))
    <div class="about-info anim-left">
        @if(!empty(trim($block->content['title'] ?? '')))
        <h2>{{ $block->content['title'] }}</h2>
        @endif
        @if(!empty(trim($block->content['description'] ?? '')))
        <p>{{ $block->content['description'] }}</p>
        @endif
    </div>
    @endif
    @foreach($block->content['image'] ?? [] as $imageUrl)
    <div class="item transform-item anim-right">
        @php $url = \Orchid\Attachment\Models\Attachment::find($block->content['image'][0] ?? '')->url ?? '' @endphp
        @if($url)<img src="{{ url($url) }}">@endif
    </div>
    @endforeach
</div>