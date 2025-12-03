<?php

namespace App\Orchid\Layouts;

use Orchid\Screen\Actions\Menu;
use Orchid\Screen\Layouts\TabMenu;

class TabAboutLayout extends TabMenu
{
    /**
     * Get the menu elements to be displayed.
     *
     * @return Menu[]
     */
    protected function navigations(): iterable
    {
        return [
            Menu::make('About')
                ->route('platform.about'),

            Menu::make('Our Skills')
                ->route('platform.skills'),
            Menu::make('Founder')
                ->route('platform.founder'),
            Menu::make('How Work')
                ->route('platform.how'),
        ];
    }
}
