<?php
// app/Orchid/Screens/ServicesUpdateScreen.php

namespace App\Orchid\Screens;

use App\Models\ServicesContent;
use App\Models\SeoData;
use App\Orchid\Layouts\SeoLayout;
use Illuminate\Http\Request;
use Orchid\Screen\Actions\Button;
use Orchid\Screen\Fields\Input;
use Orchid\Screen\Fields\TextArea;
use Orchid\Screen\Screen;
use Orchid\Support\Facades\Layout;
use Orchid\Support\Facades\Toast;

class ServicesUpdateScreen extends Screen
{
    public $services_content;

    public function query(): iterable
    {
        $services_content = ServicesContent::first();
        return [
            'services_content' => $services_content,
            'seo' => $services_content ? $services_content->getSeoData() : null
        ];
    }

    public function name(): ?string
    {
        return 'Services Content';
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
                'Services Page' => Layout::rows([
                    Input::make('services_content.title')
                        ->title('Title')
                        ->placeholder('Type services title'),
                    TextArea::make('services_content.description')
                        ->title('Description')
                        ->placeholder('Type services description')
                ]),
                'SEO' => new SeoLayout(),
        ];
    }

    public function CreateOrUpdate(Request $request)
    {
        $validated = $request->validate([
            'services_content.title' => 'required|string|max:255',
            'services_content.description' => 'required|string',
        ]);

        $services_content = ServicesContent::firstOrNew();
        $services_content->fill($validated['services_content'])->save();

        // Сохраняем SEO данные
        if ($services_content->seo) {
            $services_content->seo->update($request->input('seo', []));
        } else {
            $seoData = array_merge(
                ['page_type' => ServicesContent::class, 'page_id' => $services_content->id],
                $request->input('seo', [])
            );
            SeoData::create($seoData);
        }

        Toast::info('Successfully saved!');
        return redirect()->route('platform.services.content');
    }
}