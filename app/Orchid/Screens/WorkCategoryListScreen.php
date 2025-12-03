<?php

namespace App\Orchid\Screens;

use App\Models\WorkCategory;
use App\Orchid\Layouts\WorksTabLayout;
use Orchid\Screen\Screen;
use Orchid\Screen\Actions\Link;
use Orchid\Screen\TD;
use Orchid\Support\Facades\Layout;

class WorkCategoryListScreen extends Screen
{
    public function query(): iterable
    {
        return [
            'categories' => WorkCategory::all(),
        ];
    }

    public function name(): ?string
    {
        return 'Work Categories';
    }

    public function commandBar(): iterable
    {
        return [
            Link::make('Add New Category')
                ->icon('plus')
                ->route('platform.workcategories.edit'),
        ];
    }

    public function layout(): iterable
    {
        return [
            WorksTabLayout::class,
            Layout::table('categories', [
                TD::make('id', 'ID'),
                TD::make('name', 'Main Category'),
                TD::make('sub_categories', 'Sub Categories')->render(function ($category) {
                    return implode(', ', $category->sub_categories ?? []);
                }),
                TD::make('Actions')->render(function ($category) {
                    return Link::make('Edit')
                        ->route('platform.workcategories.edit', $category->id);
                }),
            ])
        ];
    }
}
