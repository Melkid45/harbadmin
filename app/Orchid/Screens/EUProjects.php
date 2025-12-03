<?php

namespace App\Orchid\Screens;

use App\Orchid\Layouts\TabAboutLayout;
use Illuminate\Http\Request;
use Orchid\Screen\Actions\Button;
use Orchid\Screen\Fields\Input;
use App\Models\SeoData;
use Orchid\Screen\Fields\Upload;
use Orchid\Screen\Fields\Matrix;
use Orchid\Screen\Fields\TextArea;
use Orchid\Screen\Screen;
use Orchid\Support\Facades\Alert;
use Orchid\Support\Facades\Layout;
use Orchid\Support\Facades\Toast;
use App\Models\EU;
use App\Orchid\Layouts\SeoLayout;
class EUProjects extends Screen
{
    /**
     * Fetch data to be displayed on the screen.
     *
     * @return array
     */
    public $eu;
    public function query(): iterable
    {
        $eu = EU::first();
        return [
            'eu' => $eu,
            'seo' => $eu->seo ?: new SeoData(),
        ];
    }

    /**
     * The name of the screen displayed in the header.
     *
     * @return string|null
     */
    public function name(): ?string
    {
        return 'EU projects';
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
            Layout::rows([
                Input::make('eu.title')
                ->title('Title')
                ->required()
                ->placeholder('Title'),
                TextArea::make('eu.description')
                    ->title('EU description')
                    ->rows(5)
                    ->placeholder('Type your description'),
                Input::make('eu.title_about')
                    ->title('Title About')
                    ->required()
                    ->placeholder('Title about'),
                Matrix::make('eu.about_element')
                    ->title('About Element')
                    ->columns([
                        'Description' => 'item_description',
                        'Image' => 'item_image',
                    ])
                    ->fields([
                        'item_description' => TextArea::make()->type('text'),
                        'item_image' => Upload::make(),
                    ]),
                Matrix::make('eu.logo_table')
                    ->title('Logo Table')
                    ->columns([
                        'Title' => 'item_title',
                        'Description' => 'item_description',
                        'Image' => 'item_image',
                    ])
                    ->fields([
                        'item_title' => Input::make()->type('text'),
                        'item_description' => TextArea::make()->type('text'),
                        'item_image' => Upload::make(),
                    ]),
            ]),
            'SEO' => new SeoLayout(),
        ];
    }
    public function UpdateOrCreate (Request $request) {
        $validated = $request->validate([
            'eu.title' => 'required|string',
            'eu.description' => 'required|string',
            'eu.title_about' => 'required|string',
            'eu.about_element' => 'nullable|array',
            'eu.logo_table' => 'nullable|array',
        ]);

        $eu = EU::firstOrNew();
        $eu->fill($validated['eu'])->save();
        $seoData = $request->input('seo', []);
        if ($this->eu->seo) {
            $this->eu->seo->update($seoData);
        } else {
            SeoData::create(array_merge(
                [
                    'page_type' => EU::class,
                    'page_id' => $this->eu->id
                ],
                $seoData
            ));
        }
        Toast::info('Succesfull!');
        return redirect()->route('platform.eu');
    }
    protected function saveSeoData(EU $eu, array $seoData): void
    {
        if (empty($seoData)) {
            return;
        }

        $seoData = array_merge($seoData, [
            'page_type' => EU::class,
            'page_id' => $eu->id,
        ]);

        if ($eu->seo) {
            $eu->seo->update($seoData);
        } else {
            SeoData::create($seoData);
        }
    }
}
