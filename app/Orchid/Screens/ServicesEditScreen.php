<?php

namespace App\Orchid\Screens;

use App\Models\SeoData;
use App\Models\Services;
use App\Orchid\Layouts\SeoLayout;
use Illuminate\Http\Request;
use Orchid\Screen\Actions\Button;
use Orchid\Screen\Fields\Input;
use Orchid\Screen\Fields\Matrix;
use Orchid\Screen\Fields\TextArea;
use Orchid\Screen\Fields\Upload;
use Orchid\Screen\Screen;
use Orchid\Support\Facades\Alert;
use Orchid\Support\Facades\Layout;
use Orchid\Support\Facades\Toast;

class ServicesEditScreen extends Screen
{
    /**
     * Fetch data to be displayed on the screen.
     *
     * @return array
     */
    public $services;
    public function query(Services $services): iterable
    {
        if ($services->exists) {
            $services->load('attachments');
        }

        $this->services = $services;

        return [
            'services' => $services,
            'seo' => $services->seo ?: new SeoData(),
        ];
    }

    /**
     * The name of the screen displayed in the header.
     *
     * @return string|null
     */
    public function name(): ?string
    {
        return $this->services->exists ? 'Edit service' : 'Creating a new service';
    }

    /**
     * The screen's action buttons.
     *
     * @return \Orchid\Screen\Action[]
     */
    public function commandBar(): iterable
    {
        return [
            Button::make('Create service')
                ->icon('pencil')
                ->method('createOrUpdate')
                ->canSee(!$this->services->exists),

            Button::make('Update')
                ->icon('note')
                ->method('createOrUpdate')
                ->canSee($this->services->exists),

            Button::make('Remove')
                ->icon('trash')
                ->method('remove')
                ->canSee($this->services->exists),
        ];
    }

    /**
     * The screen's layout elements.
     *
     * @return \Orchid\Screen\Layout[]|string[]
     */
    public function layout(): iterable
    {
        $services = $this->services;
        return [
            Layout::tabs([
                'Main Information' => Layout::rows([
                    Input::make('services.title')
                        ->title('Title')
                        ->value($services->title ?? '')
                        ->placeholder('Attractive but mysterious title'),
                    TextArea::make('services.description')
                        ->title('Description')
                        ->rows(3)
                        ->maxlength(200)
                        ->placeholder('Brief description for preview'),
                    Upload::make('services.preview')
                        ->targetId()
                        ->title('Service Preview')
                        ->width(2000)
                        ->height(1000),
                    Upload::make('services.video')
                        ->title('Video File')
                        ->acceptedFiles('video/*')
                        ->maxFiles(1)
                        ->help('Upload MP4, MOV or other video format'),
                    Matrix::make('services.children')
                        ->title('Children Services')
                        ->columns([
                            'Title' => 'item_title',
                            'Description' => 'item_description',
                            'Preview' => 'item_preview',
                            'Video' => 'item_video',
                        ])
                        ->fields([
                            'item_title' => Input::make()->type('text'),
                            'item_description' => Input::make()->type('text'),
                            'item_preview' => Upload::make(),
                            'item_video' => Upload::make(),
                        ])
                ]),
                'SEO' => new SeoLayout()
            ])
        ];
    }

    public function createOrUpdate(Request $request)
    {
        $validated = $request->validate([
            'services.title' => 'required|string|max:255',
            'services.description' => 'required|nullable|string',
            'services.preview' => 'nullable|array',
            'services.video' => 'nullable|array',
            'services.children' => 'nullable|array|nullable'
        ]);

        $servicesData = $validated['services'];
        $seoData = $request->input('seo', []);
        // Обработка превью
        if (isset($servicesData['preview']) && is_array($servicesData['preview'])) {
        }

        // Обработка видео
        if (isset($servicesData['video']) && is_array($servicesData['video'])) {
            $servicesData['video'] = !empty($servicesData['video']) ? $servicesData['video'][0] : null;
        }

        $this->services->fill($servicesData)->save();
        if (empty($seoData['meta_description']) && !empty($servicesData['description'])) {
            $seoData['meta_description'] = $servicesData['description'];
        }
        if (empty($seoData['og_description']) && !empty($servicesData['description'])) {
            $seoData['og_description'] = $servicesData['description'];
        }
        if (empty($seoData['twitter_description']) && !empty($servicesData['description'])) {
            $seoData['twitter_description'] = $servicesData['description'];
        }

        if (empty($seoData['og_image']) && !empty($servicesData['preview'])) {
            $preview = is_array($servicesData['preview']) ? $servicesData['preview'][0] : $servicesData['preview'];
            if ($preview) {
                $seoData['og_image'] = $preview;
            }
        }

        $this->services->fill($servicesData)->save();

        if ($this->services->seo) {
            $this->services->seo->update($seoData);
        } else {
            SeoData::create(array_merge(
                [
                    'page_type' => Services::class,
                    'page_id' => $this->services->id
                ],
                $seoData
            ));
        }
        Toast::info('You have successfully created a service.');

        return redirect()->route('platform.services.list');
    }
    public function remove()
    {
        $this->services->delete();
        Toast::info('Service deleted');
        return redirect()->route('platform.services.list');
    }
}
