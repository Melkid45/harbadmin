<?php
// app/Orchid/Screens/WorksUpdateScreen.php

namespace App\Orchid\Screens;

use App\Models\WorksContent;
use App\Models\SeoData;
use App\Orchid\Layouts\SeoLayout;
use Illuminate\Http\Request;
use Orchid\Screen\Actions\Button;
use Orchid\Screen\Fields\Input;
use Orchid\Screen\Fields\TextArea;
use Orchid\Screen\Screen;
use Orchid\Support\Facades\Layout;
use Orchid\Support\Facades\Toast;

class WorksUpdateScreen extends Screen
{
    public $works_content;

    public function query(): iterable
    {
        $works_content = WorksContent::first();
        return [
            'works_content' => $works_content,
            'seo' => $works_content ? $works_content->getSeoData() : null
        ];
    }

    public function name(): ?string
    {
        return 'Works Content';
    }

    public function commandBar(): iterable
    {
        return [
            Button::make('Save')->icon('note')->method('CreateOrUpdate'),
        ];
    }

    public function layout(): iterable
    {
        return [
                'Works Page' => Layout::rows([
                    Input::make('works_content.title')
                        ->title('Title')
                        ->placeholder('Type works title'),
                    TextArea::make('works_content.description')
                        ->title('Description')
                        ->placeholder('Type works description')
                ]),
                'SEO' => new SeoLayout(),
        ];
    }

    public function CreateOrUpdate(Request $request)
    {
        $validated = $request->validate([
            'works_content.title' => 'required|string|max:255',
            'works_content.description' => 'required|string',
        ]);

        $works_content = WorksContent::firstOrNew();
        $works_content->fill($validated['works_content'])->save();

        if ($works_content->seo) {
            $works_content->seo->update($request->input('seo', []));
        } else {
            $seoData = array_merge(
                ['page_type' => WorksContent::class, 'page_id' => $works_content->id],
                $request->input('seo', [])
            );
            SeoData::create($seoData);
        }

        Toast::info('Successfully saved!');
        return redirect()->route('platform.works.content');
    }
}