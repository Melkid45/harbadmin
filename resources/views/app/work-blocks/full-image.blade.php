<div class="full-item transform-item anim-opacity">
    @php $url = \Orchid\Attachment\Models\Attachment::find($block->content['image'][0] ?? '')->url ?? '' @endphp
    @if($url)<img src="{{ url($url) }}">@endif
</div>