<?php

namespace App\Orchid\Layouts;

use Orchid\Screen\Actions\Menu;
use Orchid\Screen\Layouts\TabMenu;

class WorksTabLayout extends TabMenu
{
    /**
     * Get the menu elements to be displayed.
     *
     * @return Menu[]
     */
    protected function navigations(): iterable
    {
        return [
            Menu::make('Works')
                ->route('platform.work.list'),
            Menu::make('Categories')
                ->route('platform.workcategories.list'),
        ];
    }
}
