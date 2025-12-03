<?php

namespace App\Orchid\Screens;

use App\Models\Together;
use App\Orchid\Layouts\TabMenuLayout;
use Orchid\Support\Facades\Alert;
use Illuminate\Http\Request;
use Orchid\Screen\Actions\Button;
use Orchid\Screen\Fields\Input;
use Orchid\Screen\Fields\Matrix;
use Orchid\Screen\Screen;
use Orchid\Support\Facades\Layout;
use Orchid\Support\Facades\Toast;

class TogetherScreen extends Screen
{

    /**
     * 
     * @var Together
     * 
     */
    public $together;
    /**
     * Fetch data to be displayed on the screen.
     * 
     * @return array
     */
    public function query(): iterable
    {
        $this->together = Together::first() ?? new Together();
        return [
            'together' => $this->together,
        ];
    }

    /**
     * The name of the screen displayed in the header.
     *
     * @return string|null
     */
    public function name(): ?string
    {
        return 'Together Block';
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
                ->method('createOrUpdate')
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
            TabMenuLayout::class,
            Layout::rows([
                Input::make('together.title')
                    ->title('Title')
                    ->placeholder('Block title'),
                Matrix::make('together.list_elements')
                    ->title('Elements List')
                    ->columns([
                        'Description' => 'description',
                    ])
                    ->fields([
                        'description' => Input::make()->type('text'),
                    ])
            ])
        ];
    }

    public function createOrUpdate(Request $request)
    {
        $validated = $request->validate([
            'together.title' => 'required|string',
            'together.list_elements' => 'nullable|array'
        ]);

        $this->together->fill($validated['together'])->save();
        Toast::info('Succesfull!');
        return redirect()->route('platform.together');
    }
}
