<?php

namespace App\Orchid\Screens;

use App\Models\Partners;
use App\Orchid\Layouts\PartnersListLayout;
use Illuminate\Http\Request;
use Orchid\Screen\Actions\Link;
use Orchid\Screen\Screen;
use Orchid\Support\Facades\Toast;
use Orchid\Support\Facades\Layout;
class PartnersListScreen extends Screen
{
    /**
     * Query data.
     *
     * @return array
     */
    public function query(): array
    {
        return [
            'partners' => Partners::ordered()->paginate()
        ];
    }

    /**
     * The name is displayed on the user's screen and in the headers
     */
    public function name(): ?string
    {
        return 'Partners';
    }

    /**
     * The description is displayed on the user's screen under the heading
     */
    public function description(): ?string
    {
        return "All Partners";
    }

    /**
     * Button commands.
     *
     * @return Link[]
     */
    public function commandBar(): array
    {
        return [
            Link::make('Create new')
                ->icon('pencil')
                ->route('platform.partners.edit')
        ];
    }

    /**
     * Views.
     *
     * @return Layout[]
     */
    public function layout(): array
    {
        return [
            PartnersListLayout::class,
            Layout::view('platform.partners-order')
        ];
    }

    /**
     * Toggle visibility for partner
     *
     * @param Request $request
     * @return void
     */
    public function toggleVisibility(Request $request)
    {
        $partner = Partners::findOrFail($request->get('id'));
        $field = $request->get('field');

        if (in_array($field, ['visible_home', 'visible_about'])) {
            $partner->update([
                $field => !$partner->$field
            ]);

            Toast::info("Visibility updated!");
        }

        return redirect()->route('platform.partners.list');
    }
    public function updateOrder(Request $request)
    {
        $order = $request->get('order');

        foreach ($order as $position => $id) {
            Partners::where('id', $id)->update(['order_column' => $position + 1]);
        }

        Toast::info("Order updated successfully!");

        return response()->json(['success' => true]);
    }
}
