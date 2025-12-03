<div class="block-container card mb-4" data-block-id="{{ $blockId }}" id="block-{{ $blockId }}">
    <div class="card-header drag-handle bg-light cursor-move">
        <div class="d-flex justify-content-between align-items-center">
            <h5 class="mb-0">
                <i class="icon-menu mr-2"></i>
                {{ $blockTitle }} #{{ $blockNumber }}
            </h5>
            <span class="text-muted small">
                <i class="icon-arrow-up-down"></i> Drag to reorder
            </span>
        </div>
    </div>

    <!-- Содержимое блока -->
    <div class="card-body">
        @foreach($fields as $field)
            {!! $field !!}
        @endforeach
    </div>
</div>