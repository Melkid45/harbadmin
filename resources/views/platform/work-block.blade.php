<div class="work-block card mb-3" data-block-id="{{ $blockId }}">
    <div class="card-header bg-light drag-handle cursor-grab">
        <div class="d-flex justify-content-between align-items-center">
            <h6 class="mb-0">
                <i class="icon-menu me-2"></i>
                {{ $blockTitle }} #{{ $blockNumber }}
            </h6>
            <small class="text-muted">Drag to reorder</small>
        </div>
    </div>
    <div class="card-body">
        {!! $fields !!}
    </div>
</div>