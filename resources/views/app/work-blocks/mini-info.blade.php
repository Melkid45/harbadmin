<div class="video-reels__body">
    <div class="reels-information">
        <div class="item anim-left">
            <h3>{{ $block->content['title1'] ?? '' }}</h3>
            <p>
                {{ $block->content['description1'] ?? '' }}
            </p>
        </div>
        <div class="item anim-right">
            <h3>{{ $block->content['title2'] ?? '' }}</h3>
            <p>
                {{ $block->content['description2'] ?? '' }}
            </p>
        </div>
    </div>
</div>