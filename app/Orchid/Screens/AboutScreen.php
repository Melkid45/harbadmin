<?php

namespace App\Orchid\Screens;

use App\Models\About;
use App\Models\Skills;
use App\Models\How;
use App\Models\SeoData;
use App\Models\Founder;
use App\Orchid\Layouts\SeoLayout;
use Illuminate\Http\Request;
use Orchid\Screen\Actions\Button;
use Orchid\Screen\Fields\Input;
use Orchid\Screen\Fields\Matrix;
use Orchid\Screen\Fields\TextArea;
use Orchid\Screen\Screen;
use Orchid\Screen\Fields\Upload;
use Orchid\Support\Facades\Alert;
use Orchid\Support\Facades\Layout;
use Orchid\Support\Facades\Toast;

class AboutScreen extends Screen
{
    /**
     * @var About
     */
    public $about;

    /**
     * @var Founder
     */
    public $founder;

    /**
     * Fetch data to be displayed on the screen.
     *
     * @return array
     */
    public function query(): iterable
    {
        $about = About::first();
        $skills = Skills::first();
        $founder = Founder::firstOrNew();
        $founder->load('attachment');
        $how = How::first();

        return [
            'about' => $about,
            'seo' => $about ? $about->seo : null,
            'skills' => $skills,
            'founder' => $founder,
            'how' => $how,
        ];
    }

    /**
     * The name of the screen displayed in the header.
     *
     * @return string|null
     */
    public function name(): ?string
    {
        return 'About';
    }

    /**
     * The screen's action buttons.
     *
     * @return \Orchid\Screen\Action[]
     */
    public function commandBar(): iterable
    {
        return [
            Button::make('Save')
                ->icon('bs.check-circle')
                ->method('save'),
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
                TextArea::make('about.title')
                    ->title('About Title')
                    ->rows(3)
                    ->placeholder('Type about title'),

                TextArea::make('about.description')
                    ->title('Description')
                    ->rows(5)
                    ->placeholder('Type your description'),

                Matrix::make('about.attr')
                    ->title('About List')
                    ->columns([
                        'Number' => 'item_number',
                        'Description' => 'item_description',
                    ])
                    ->fields([
                        'item_number' => Input::make()->type('text'),
                        'item_description' => Input::make()->type('text'),
                    ]),
            ])->title('About Block'),

            Layout::rows([
                TextArea::make('skills.title')
                    ->title('Skills Title')
                    ->rows(5)
                    ->placeholder('Type your title'),

                Matrix::make('skills.accordion')
                    ->title('Accordion List')
                    ->columns([
                        'Title' => 'item_title',
                        'Description' => 'item_description',
                    ])
                    ->fields([
                        'item_title' => Input::make()->type('text'),
                        'item_description' => Input::make()->type('text'),
                    ]),
            ])->title('Skills Block'),

            Layout::rows([
                Input::make('founder.title')
                    ->title('Title')
                    ->placeholder('Type title'),

                TextArea::make('founder.description')
                    ->title('Description')
                    ->rows(5)
                    ->placeholder('Type description'),

                Upload::make('founder.signature')
                    ->acceptedFiles('image/*')
                    ->maxFiles(1)
                    ->title('Signature'),

                Upload::make('founder.photo')
                    ->acceptedFiles('image/*')
                    ->maxFiles(1)
                    ->title('Photo'),
            ])->title('Founder Block'),

            Layout::rows([
                Input::make('how.title')
                    ->title('Title')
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
                    ]),
            ])->title('How Work Block'),

                'SEO' => new SeoLayout(),
        ];
    }

    /**
     * Save the data.
     *
     * @param Request $request
     * @return \Illuminate\Http\RedirectResponse
     */
    public function save(Request $request)
    {
        // Валидация данных
        $validated = $request->validate([
            'about.title' => 'required|string|max:255',
            'about.description' => 'required|string',
            'about.attr' => 'nullable|array',
            'about.attr.*.item_number' => 'nullable|string',
            'about.attr.*.item_description' => 'nullable|string',

            'skills.title' => 'required|string|max:255',
            'skills.accordion' => 'nullable|array',
            'skills.accordion.*.item_title' => 'nullable|string',
            'skills.accordion.*.item_description' => 'nullable|string',

            'founder.title' => 'required|string|max:255',
            'founder.description' => 'required|string',
            'founder.signature' => 'sometimes|array',
            'founder.photo' => 'sometimes|array',

            'how.title' => 'required|string|max:255',
            'how.list' => 'nullable|array',
            'how.list.*.item_title' => 'nullable|string',
            'how.list.*.item_description' => 'nullable|string',

            'seo.meta_description' => 'nullable|string',
            'seo.meta_keywords' => 'nullable|string',
            'seo.og_image' => 'nullable|string',
        ]);

        try {
            // Сохраняем About
            $about = About::firstOrNew();
            $about->fill($validated['about'] ?? []);
            $about->save();

            // Сохраняем Skills
            $skills = Skills::firstOrNew();
            $skills->fill($validated['skills'] ?? []);
            $skills->save();

            // Сохраняем Founder с улучшенной обработкой файлов
            $founderData = $validated['founder'] ?? [];

            // Улучшенная обработка файлов - фильтруем пустые значения
            if (isset($founderData['signature']) && is_array($founderData['signature'])) {
                $founderData['signature'] = $this->filterFileIds($founderData['signature']);
            }

            if (isset($founderData['photo']) && is_array($founderData['photo'])) {
                $founderData['photo'] = $this->filterFileIds($founderData['photo']);
            }

            $founder = Founder::firstOrNew();
            $founder->fill($founderData);
            $founder->save();

            // Сохраняем How
            $how = How::firstOrNew();
            $how->fill($validated['how'] ?? []);
            $how->save();

            // Сохраняем SEO данные
            $this->saveSeoData($about, $validated['seo'] ?? []);

            Toast::success(__('About page updated successfully!'));

        } catch (\Exception $e) {
            Toast::error(__('Error saving data: ') . $e->getMessage());
        }

        return redirect()->route('platform.about');
    }

    /**
     * Фильтрует массив ID файлов, убирая пустые и невалидные значения
     */
    protected function filterFileIds(array $fileIds): ?int
    {
        // Фильтруем массив: убираем пустые, null, 'undefined', 0 и т.д.
        $filtered = array_filter($fileIds, function($value) {
            return !empty($value) &&
                $value !== 'undefined' &&
                $value !== 'null' &&
                $value !== 0 &&
                is_numeric($value);
        });

        // Берем первый валидный ID или null если нет валидных
        return !empty($filtered) ? (int) reset($filtered) : null;
    }

    /**
     * Save SEO data for the about page.
     *
     * @param About $about
     * @param array $seoData
     * @return void
     */
    protected function saveSeoData(About $about, array $seoData): void
    {
        if (empty($seoData)) {
            return;
        }

        $seoData = array_merge($seoData, [
            'page_type' => About::class,
            'page_id' => $about->id,
        ]);

        if ($about->seo) {
            $about->seo->update($seoData);
        } else {
            SeoData::create($seoData);
        }
    }
}