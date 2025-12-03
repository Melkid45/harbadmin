<?php

namespace App\Orchid\Screens;

use App\Orchid\Layouts\WorkListLayout;
use App\Models\Work;
use App\Orchid\Layouts\WorksTabLayout;
use Orchid\Screen\Actions\Link;
use Orchid\Screen\Screen;
use Illuminate\Http\Request;
use Orchid\Support\Facades\Toast;
use Orchid\Support\Facades\Layout;
class WorkListScreen extends Screen
{
    /**
     * Query data.
     *
     * @return array
     */
    public function query(): array
    {
        return [
            'works' => Work::ordered()->paginate() // Используем упорядоченный запрос
        ];
    }

    /**
     * The name is displayed on the user's screen and in the headers
     */
    public function name(): ?string
    {
        return 'Blog work';
    }

    /**
     * The description is displayed on the user's screen under the heading
     */
    public function description(): ?string
    {
        return "All blog work";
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
                ->route('platform.work.edit')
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
            WorksTabLayout::class,
            WorkListLayout::class,
            Layout::view('platform.works-order')
        ];
    }

    /**
     * Toggle visibility for work
     */
    public function toggleVisibility(Request $request)
    {
        $work = Work::findOrFail($request->get('id'));
        $field = $request->get('field');

        if (in_array($field, ['visible_home'])) {
            $work->update([
                $field => !$work->$field
            ]);

            Toast::info("Visibility updated!");
        }

        return redirect()->route('platform.work.list');
    }

    /**
     * Update work order via drag & drop
     */
    public function updateOrder(Request $request)
    {
        $order = $request->get('order');

        foreach ($order as $position => $id) {
            Work::where('id', $id)->update(['order_column' => $position + 1]);
        }

        Toast::info("Order updated successfully!");

        return response()->json(['success' => true]);
    }
}