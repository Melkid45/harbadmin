<?php

namespace App\Orchid\Screens;

use App\Models\Celebritie;
use App\Orchid\Layouts\CelebritieListLayout;
use Orchid\Screen\Actions\Link;
use Orchid\Screen\Screen;
use Orchid\Support\Facades\Layout;
use Illuminate\Http\Request;
use Orchid\Support\Facades\Toast;
class CelebritieListScreen extends Screen
{
    /**
     * Fetch data to be displayed on the screen.
     *
     * @return array
     */
    public function query(): iterable
    {
        return [
            'celebrities' => Celebritie::ordered()->paginate(),
        ];
    }

    /**
     * The name of the screen displayed in the header.
     *
     * @return string|null
     */
    public function name(): ?string
    {
        return 'Celebrities';
    }

    /**
     * The screen's action buttons.
     *
     * @return \Orchid\Screen\Action[]
     */
    public function commandBar(): iterable
    {
        return [
            Link::make('Create new')
                ->icon('pencil')
                ->route('platform.celebrities.edit')
        ];
    }

    /**
     * The screen's layout elements.
     *
     * @return \Orchid\Screen\Layout[]|string[]
     */
    public function layout(): iterable
    {
        return [
            CelebritieListLayout::class,
            Layout::view('platform.celebrities-order')
        ];
    }
    public function updateOrder(Request $request)
    {
        $order = $request->get('order');

        foreach ($order as $position => $id) {
            Celebritie::where('id', $id)->update(['order_column' => $position + 1]);
        }

        Toast::info("Order updated successfully!");

        return response()->json(['success' => true]);
    }
}
