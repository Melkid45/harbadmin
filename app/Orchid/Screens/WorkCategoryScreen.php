<?php

namespace App\Orchid\Screens;

use App\Models\WorkCategory;
use Illuminate\Http\Request;
use Orchid\Screen\Actions\Button;
use Orchid\Screen\Screen;
use Orchid\Screen\Fields\Input;
use Orchid\Screen\Fields\Matrix;
use Orchid\Support\Facades\Alert;
use Orchid\Support\Facades\Layout;
use Orchid\Support\Facades\Toast;

class WorkCategoryScreen extends Screen
{
    public $category;

    public function query(WorkCategory $category = null): array
    {
        if (!$category) {
            $category = new WorkCategory();
        }

        return [
            'category' => $category
        ];
    }

    public function name(): ?string
    {
        return $this->category->exists ? 'Edit Category' : 'Create Category';
    }

    public function commandBar(): array
    {
        return [
            Button::make('Save')
                ->icon('note')
                ->method('createOrUpdate'),

            Button::make('Remove')
                ->icon('trash')
                ->method('remove')
                ->canSee($this->category->exists),
        ];
    }

    public function layout(): array
    {
        return [
            Layout::rows([
                Input::make('category.name')
                    ->title('Title')
                    ->placeholder('Category title'),

                Matrix::make('category.subcategories')
                    ->title('Sub Categories')
                    ->columns([
                        'Title' => 'title',
                    ])
                    ->fields([
                        'title' => Input::make()->type('text'),
                    ]),
            ])
        ];
    }

    public function createOrUpdate(Request $request)
    {
        $data = $request->validate([
            'category.name' => 'required|string|max:255',
            'category.subcategories' => 'nullable|array',
        ]);

        $this->category->fill($data['category'])->save();

        Alert::info('Category saved');

        return redirect()->route('platform.workcategories.list');
    }

    public function remove()
    {
        $this->category->delete();
        Toast::info('Category deleted');

        return redirect()->route('platform.workcategories.list');
    }
}

