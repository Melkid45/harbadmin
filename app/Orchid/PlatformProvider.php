<?php

declare(strict_types=1);

namespace App\Orchid;

use Orchid\Platform\Dashboard;
use Orchid\Platform\ItemPermission;
use Orchid\Platform\OrchidServiceProvider;
use Orchid\Screen\Actions\Menu;
use Orchid\Support\Color;

class PlatformProvider extends OrchidServiceProvider
{
    /**
     * Bootstrap the application services.
     *
     * @param Dashboard $dashboard
     *
     * @return void
     */
    public function boot(Dashboard $dashboard): void
    {
        parent::boot($dashboard);

        // ...
    }

    /**
     * Register the application menu.
     *
     * @return Menu[]
     */
    public function menu(): array
    {
        return [
            Menu::make('Home')
                ->icon('bs.house')
                ->title('Main Pages')
                ->route('platform.home'),
            Menu::make('About')
                ->icon('bs.file-person')
                ->route('platform.about'),
            Menu::make('Services')
                ->icon('bs.wallet2')
                ->route('platform.services.content'),
            Menu::make('Works')
                ->icon('bs.card-list')
                ->route('platform.works.content'),
            Menu::make('Contact')
                ->icon('bs.envelope')
                ->route('platform.contact'),
            Menu::make('Eu Projects')
                ->icon('bs.envelope')
                ->route('platform.eu'),
            Menu::make('Works')
                ->title('Other')
                ->icon('bs.person-workspace')
                ->route('platform.work.list'),
            Menu::make('Services')
                ->icon('bs.cash-stack')
                ->route('platform.services.list'),
            Menu::make('Partners')
                ->icon('bs.people-fill')
                ->route('platform.partners.list'),
            Menu::make('Team')
                ->icon('bs.person-standing')
                ->route('platform.teams.list'),
            Menu::make('Celebrities')
                ->icon('bs.person-standing')
                ->route('platform.celebrities.list'),
        ];
    }

    /**
     * Register permissions for the application.
     *
     * @return ItemPermission[]
     */
    public function permissions(): array
    {
        return [
            ItemPermission::group(__('System'))
                ->addPermission('platform.systems.roles', __('Roles'))
                ->addPermission('platform.systems.users', __('Users')),
        ];
    }
}
