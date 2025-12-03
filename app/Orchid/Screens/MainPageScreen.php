<?php

namespace App\Orchid\Screens;

use App\Models\Hero;
use App\Models\Together;
use App\Models\SeoData;
use App\Orchid\Layouts\SeoLayout;
use App\Orchid\Layouts\TabMenuLayout;
use Orchid\Screen\Actions\Button;
use Orchid\Screen\Fields\Input;
use Orchid\Screen\Fields\TextArea;
use Orchid\Screen\Fields\Upload;
use Illuminate\Http\Request;
use Orchid\Screen\Fields\Code;
use Orchid\Screen\Fields\SimpleMDE;
use Orchid\Screen\Screen;
use Orchid\Support\Facades\Layout;
use Orchid\Support\Facades\Toast;
use Orchid\Screen\Fields\Matrix;
class MainPageScreen extends Screen
{
    public $hero;

    /**
     * Fetch data to be displayed on the screen.
     *
     * @return array
     */
    public function query(): iterable
    {
        $this->hero = Hero::firstOrNew([]);
        $this->together = Together::first() ?? new Together();
        return [
            'hero' => $this->hero,
            'video' => $this->hero->attachment()->get(),
            'seo' => $this->hero ? $this->hero->getSeoData() : null,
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
        return 'Home Page';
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

            Button::make('Remove')
                ->icon('bs.trash')
                ->method('clear')
                ->confirm('Are you sure you want to remove the hero block?')
                ->novalidate(),
        ];
    }

    /**
     * The screen's layout elements.
     *
     * @return \Orchid\Screen\Layout[]|string[]
     */
    public function layout(): iterable
    {
        $hero = Hero::firstOrNew([]);
        $videoIds = $hero->attachment()->get()->pluck('id')->toArray();

        return [
            Layout::rows([
                TextArea::make('hero.title')
                    ->title('Title')
                    ->rows(3)
                    ->placeholder('Write Title'),
                TextArea::make('hero.description')
                    ->title('Description')
                    ->placeholder('Type Description')
                    ->rows(5)
                    ->value($hero->description),

                Upload::make('hero.video')
                    ->title('Video File')
                    ->maxFiles(1)
                    ->value($videoIds)
                    ->help('Upload video file (max: 1 file)'),
            ])->title('Hero Block'),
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
            ])->title('Together Block'),
            'SEO' => (new SeoLayout())->title('Seo Block'),
        ];
    }

    /**
     * Сохранение данных hero
     *
     * @param Request $request
     * @return \Illuminate\Http\RedirectResponse
     */
    public function save(Request $request)
    {
        $request->validate([
            'hero.title' => 'required|nullable|string|max:255',
            'hero.description' => 'required|nullable|string',
            'together.title' => 'required|string',
            'together.list_elements' => 'nullable|array'
        ]);

        $hero = Hero::firstOrNew([]);
        $together = Together::firstOrNew([]);
        $hero->fill([
            'title' => $request->input('hero.title'),
            'description' => $request->input('hero.description'),
        ]);
        $together->fill([
            'title' => $request->input('together.title'),
            'description' => $request->input('together.description'),
        ]);
        if ($request->has('hero.video')) {
            $videoIds = $request->input('hero.video', []);
            $hero->video = !empty($videoIds) ? $videoIds[0] : null;
        }

        $hero->save();
        $together->save();
        if ($hero->seo) {
            $hero->seo->update($request->input('seo', []));
        } else {
            $seoData = array_merge(
                ['page_type' => Hero::class, 'page_id' => $hero->id],
                $request->input('seo', [])
            );
            SeoData::create($seoData);
        }
        Toast::success('Hero Block successfully saved!');
        return redirect()->route('platform.home');
    }

    /**
     * Сброс формы
     *
     * @return \Illuminate\Http\RedirectResponse
     */
    public function clear()
    {
        $hero = Hero::first();
        if ($hero) {
            $hero->attachment()->delete();
            $hero->delete();
            Toast::info('Hero Block removed!');
        }

        return redirect()->route('platform.home');
    }
}
