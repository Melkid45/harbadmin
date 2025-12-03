<?php

namespace App\Orchid\Layouts;

use App\Models\Work;
use Orchid\Screen\TD;
use Orchid\Screen\Actions\Link;
use Orchid\Screen\Layouts\Table;
use Orchid\Screen\Actions\Button;

class WorkListLayout extends Table
{
    /**
     * Data source.
     *
     * @var string
     */
    public $target = 'works';

    /**
     * @return TD[]
     */
    public function columns(): array
    {
        return [
            TD::make('drag', 'Sort')
                ->alignCenter()
                ->render(function (Work $work) {
                    return '<div class="drag-handle" style="cursor: move; padding: 5px;">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-grip-vertical" viewBox="0 0 16 16">
                                    <path d="M7 2a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zM7 5a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zM7 8a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm-3 3a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm-3 3a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0z"/>
                                </svg>
                            </div>';
                }),

            TD::make('title', 'Title')
                ->sort()
                ->render(function (Work $work) {
                    return Link::make($work->title)
                        ->route('platform.work.edit', $work);
                }),

            TD::make('visible_home', 'Home Page')
                ->sort()
                ->alignCenter()
                ->render(function (Work $work) {
                    return Button::make()
                        ->method('toggleVisibility')
                        ->icon($work->visible_home ? 'check' : 'close')
                        ->class('p-1 bg-transparent btn btn-outline-secondary rounded')
                        ->parameters([
                            'id' => $work->id,
                            'field' => 'visible_home',
                        ]);
                }),
        ];
    }
}