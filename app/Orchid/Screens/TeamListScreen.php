<?php

namespace App\Orchid\Screens;

use App\Models\Team;
use App\Orchid\Layouts\TeamListLayout;
use Orchid\Screen\Actions\Link;
use Orchid\Screen\Actions\Button;
use Orchid\Screen\Screen;
use Orchid\Support\Facades\Layout;
use Illuminate\Http\Request;
use Orchid\Support\Facades\Toast;
class TeamListScreen extends Screen
{
    /**
     * Query data.
     *
     * @return array
     */
    public function query(): iterable
    {
        return [
            'team' => Team::ordered()->paginate()
        ];
    }

    /**
     * The name of the screen displayed in the header.
     *
     * @return string|null
     */
    public function name(): ?string
    {
        return 'Team';
    }

    /**
     * The screen's action buttons.
     *
     * @return Link[]
     */
    public function commandBar(): iterable
    {
        return [
            Link::make('Create new')
            ->icon('pencil')
            ->route('platform.teams.edit')
        ];
    }

    /**
     * The screen's layout elements.
     *
     * @return Layout[]
     */
    public function layout(): iterable
    {
        return [
            TeamListLayout::class,
            Layout::view('platform.team-order')
        ];
    }
    public function updateOrder(Request $request)
    {
        $order = $request->get('order');

        foreach ($order as $position => $id) {
            Team::where('id', $id)->update(['order_column' => $position + 1]);
        }

        Toast::info("Order updated successfully!");

        return response()->json(['success' => true]);
    }
}
