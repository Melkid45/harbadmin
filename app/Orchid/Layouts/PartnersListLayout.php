<?php

namespace App\Orchid\Layouts;

use App\Models\Partners;
use Illuminate\Http\Request;
use Orchid\Screen\Actions\Button;
use Orchid\Screen\Actions\Link;
use Orchid\Screen\Fields\CheckBox;
use Orchid\Screen\Layouts\Table;
use Orchid\Screen\TD;

class PartnersListLayout extends Table
{
    /**
     * Data source.
     *
     * @var string
     */
    public $target = 'partners';

    /**
     * @return TD[]
     */
    public function columns(): array
    {
        return [
            TD::make('drag', 'Sort')
                ->alignCenter()
                ->render(function (Partners $partners) {
                    return '<div class="drag-handle" style="cursor: move; padding: 5px;">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-grip-vertical" viewBox="0 0 16 16">
                                    <path d="M7 2a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zM7 5a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zM7 8a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm-3 3a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm-3 3a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0z"/>
                                </svg>
                            </div>';
                }),
            TD::make('name', 'Name')
                ->sort()
                ->filter(TD::FILTER_TEXT)
                ->render(function (Partners $partner) {
                    return Link::make($partner->name)
                        ->route('platform.partners.edit', $partner);
                }),

            TD::make('link', 'Link')
                ->render(function (Partners $partner) {
                    return $partner->link ?
                        Link::make($partner->link)
                        ->href($partner->link)
                        ->target('_blank')
                        ->icon('link') :
                        '—';
                }),

            TD::make('visible_home', 'Home Page')
                ->sort()
                ->alignCenter()
                ->render(function (Partners $partner) {
                    return Button::make()
                        ->method('toggleVisibility')
                        ->icon($partner->visible_home ? 'check' : 'close')
                        ->rawClick()
                        ->parameters([
                            'id' => $partner->id,
                            'field' => 'visible_home',
                            '_token' => csrf_token(),
                        ]);
                }),

            TD::make('visible_about', 'About Page')
                ->sort()
                ->alignCenter()
                ->render(function (Partners $partner) {
                    return Button::make()
                        ->method('toggleVisibility')
                        ->icon($partner->visible_about ? 'check' : 'close')
                        ->rawClick()
                        ->parameters([
                            'id' => $partner->id,
                            'field' => 'visible_about',
                            '_token' => csrf_token(),
                        ]);
                }),
        ];
    }
}
