<?php

namespace App\Orchid\Screens;

use App\Models\Skills;
use App\Orchid\Layouts\TabAboutLayout;
use Illuminate\Http\Request;
use Orchid\Screen\Actions\Button;
use Orchid\Screen\Fields\Input;
use Orchid\Screen\Fields\Matrix;
use Orchid\Screen\Fields\TextArea;
use Orchid\Screen\Screen;
use Orchid\Support\Facades\Alert;
use Orchid\Support\Facades\Layout;
use Orchid\Support\Facades\Toast;

class SkillsScreen extends Screen
{
    /**
     * 
     * @var Skills
     * 
     */
    public $skills;

    /**
     * Fetch data to be displayed on the screen.
     *
     * @return array
     */
    public function query(): iterable
    {
        $skills = Skills::first();
        return [
            'skills' => $skills
        ];
    }

    /**
     * The name of the screen displayed in the header.
     *
     * @return string|null
     */
    public function name(): ?string
    {
        return 'Skills';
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
                ->method('UpdateOrCreate')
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
                TextArea::make('skills.title')
                    ->title('Skills title')
                    ->rows(5)
                    ->placeholder('Type your title'),
                Matrix::make('skills.accordion')
                    ->title('Accordion list')
                    ->columns([
                        'Title' => 'item_title',
                        'Description' => 'item_description'
                    ])
                    ->fields([
                        'item_title' => Input::make()->type('text'),
                        'item_description' => Input::make()->type('text'),
                    ])
            ])->title('Skills Block')
        ];
    }


    public function UpdateOrCreate (Request $request) {
        $validated = $request->validate([
            'skills.title' => 'required|string',
            'skills.accordion' => 'required|nullable|array'
        ]);

        $skills = Skills::firstOrNew();
        $skills->fill($validated['skills'])->save();
        Toast::info('Succesfull!');
        return redirect()->route('platform.skills');
    }
}
