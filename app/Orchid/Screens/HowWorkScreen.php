<?php

namespace App\Orchid\Screens;

use App\Models\How;
use App\Orchid\Layouts\TabAboutLayout;
use Illuminate\Http\Request;
use Orchid\Screen\Actions\Button;
use Orchid\Screen\Fields\Input;
use Orchid\Screen\Fields\Matrix;
use Orchid\Support\Facades\Layout;
use Orchid\Screen\Screen;
use Orchid\Support\Facades\Alert;
use Orchid\Support\Facades\Toast;

class HowWorkScreen extends Screen
{
    /**
     * Fetch data to be displayed on the screen.
     *@var How
     * @return array
     */

    public $how;
    public function query(): iterable
    {
        $how = How::first();

        return [
            'how' => $how
        ];
    }

    /**
     * The name of the screen displayed in the header.
     *
     * @return string|null
     */
    public function name(): ?string
    {
        return 'How';
    }

    /**
     * The screen's action buttons.
     *
     * @return \Orchid\Screen\Action[]
     */
    public function commandBar(): iterable
    {
        return [
            Button::make('Update')
                ->icon('pencil')
                ->method('Update')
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
            TabAboutLayout::class,
            Layout::rows([
                Input::make('how.title')
                    ->title('title')
                    ->placeholder('Type title'),
                Matrix::make('how.list')
                    ->title('List')
                    ->columns([
                        'Title' => 'item_title',
                        'Description' => 'item_description',
                    ])
                    ->fields([
                        'item_title' => Input::make()->type('text'),
                        'item_description' => Input::make()->type('text'),
                    ])
            ])->title('How Work Block')
        ];
    }

    public function Update(Request $request)
    {
        $validated = $request->validate([
            'how.title' => 'required|string',
            'how.list' => 'nullable|array'
        ]);

        $how = How::firstOrNew();
        $how->fill($validated['how'])->save();
        Toast::info('Succsesfully!');
        return redirect()->route('platform.how');
    }
}
