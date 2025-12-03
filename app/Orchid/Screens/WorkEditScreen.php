<?php

namespace App\Orchid\Screens;

use App\Models\Work;
use App\Models\WorkCategory;
use App\Models\SeoData;
use App\Models\WorkBlock;
use App\Orchid\Layouts\SeoLayout;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Orchid\Screen\Fields\Input;
use Orchid\Screen\Fields\TextArea;
use Orchid\Screen\Fields\Upload;
use Orchid\Screen\Fields\Select;
use Orchid\Screen\Fields\Quill;
use Orchid\Support\Facades\Layout;
use Orchid\Screen\Actions\Button;
use Orchid\Screen\Screen;
use Orchid\Support\Facades\Toast;
use App\Models\Team;
class WorkEditScreen extends Screen
{
    public $work;
    public $blocks;

    public function query($work = null): array
    {
        if ($work === null) {
            $this->work = new Work();
            $this->blocks = collect();

            return [
                'work' => $this->work,
                'seo' => new SeoData(),
            ];
        }

        // Если work передается как строка (slug)
        if (is_string($work)) {
            $work = Work::where('title', $work)->first();
        }

        if (!$work) {
            abort(404);
        }

        $this->work = $work;
        $this->blocks = WorkBlock::where('work_id', $work->id)->orderBy('order')->get();

        return [
            'work' => $work,
            'seo' => $work->seo ?: new SeoData(),
        ];
    }

    public function name(): ?string
    {
        return $this->work->exists ? 'Edit work' : 'Create work';
    }

    public function commandBar(): array
    {
        return [
            Button::make('Save Work')->icon('note')->method('saveWork'),
            Button::make('Remove')
                ->icon('trash')
                ->method('remove')
                ->canSee($this->work->exists),
        ];
    }

    public function layout(): array
    {
        $mainCategories = WorkCategory::pluck('name', 'name')->toArray();
        $team = Team::pluck('name', 'name')->toArray();
        $allSubCategories = WorkCategory::all()
            ->mapWithKeys(fn($cat) => [$cat->name => $cat->subcategories ?? []])
            ->toArray();
        $allSubCategoriesFlat = collect($allSubCategories)->flatten()->unique()->mapWithKeys(fn($v) => [$v => $v])->toArray();

        return [
            Layout::tabs([
                'Main Information' => [
                    Layout::rows([
                        Input::make('work.title')->title('Title'),
                        Input::make('work.industry')->title('Industry'),
                        Input::make('work.celebrity')->title('Celebrity'),
                        Input::make('work.project_link_type')->title('Project Link type'),
                        Input::make('work.project_link')->title('Project Link'),
                        Input::make('work.vimeo_frame')->title('Vimeo Frame'),
                        TextArea::make('work.description')->title('Description')->rows(3),
                        Upload::make('work.preview')->title('Preview')->maxFiles(2),
                        Upload::make('work.video_file')->maxFiles(1)->title('Video File'),
                        Select::make('work.team_choose')->title('Team`s member')->options($team)->multiple(),
                        Select::make('work.main_category')->title('Main Categories')->options($mainCategories)->multiple(),
                        Select::make('work.sub_category')
                            ->title('Sub Categories')
                            ->options($allSubCategoriesFlat)
                            ->multiple(),
                    ]),


                    Layout::view('platform.blocks-buttons'),

                    $this->getBlocksAccordion(),

                    Layout::view('platform.blocks-sortable', [
                        'workId' => $this->work->id,
                        'blocks' => $this->blocks,
                    ]),

                ],

                'SEO' => new SeoLayout()
            ]),
        ];
    }

    private function getBlocksAccordion()
    {
        $blocks = $this->blocks ?? [];

        $accordionItems = [];

        foreach ($blocks as $index => $block) {
            $content = $block->content ?? [];
            $blockTitle = match ($block->type) {
                'gallery-3' => 'Gallery (3 photos)',
                'full-image' => 'Full Image',
                'full-info' => 'Full Info Block',
                'gallery-4' => 'Gallery (4 photos)',
                'mini-info' => 'Mini Info Block',
                'info-2photos' => 'Info Block (2 photos)',
                'reels' => 'Reels',
                default => 'Content Block'
            };

            $fields = [
                Input::make("blocks.{$block->id}.id")
                    ->type('hidden')
                    ->value($block->id)
                    ->id("block-id-{$block->id}")
                    ->class('d-none'),
                Input::make("blocks.{$block->id}.type")
                    ->type('hidden')
                    ->value($block->type)
                    ->class('d-none'),
                Input::make("blocks.{$block->id}.order")
                    ->type('hidden')
                    ->value($block->order)
                    ->id("block-order-{$block->id}")
                    ->class('d-none'),

                Button::make('Delete Block')
                    ->method('removeBlock')
                    ->icon('trash')
                    ->rawClick()
                    ->parameters(['block_id' => $block->id])
                    ->class('btn btn-outline-danger btn-sm'),
            ];
            switch ($block->type) {
                case 'gallery-3':
                    $fields[] = Input::make("blocks.{$block->id}.content.title")
                        ->title('Title')
                        ->value($content['title'] ?? '')
                        ->placeholder('Gallery title');
                    $fields[] = Upload::make("blocks.{$block->id}.content.images")
                        ->title('Images (max 3)')
                        ->maxFiles(3)
                        ->value($content['images'] ?? []);
                    break;

                case 'full-image':
                    $fields[] = Upload::make("blocks.{$block->id}.content.image")
                        ->title('Image')
                        ->maxFiles(1)
                        ->value($content['image'] ?? []);
                    $fields[] = Input::make("blocks.{$block->id}.content.alt")
                        ->title('Alt Text')
                        ->value($content['alt'] ?? '')
                        ->placeholder('Image description');
                    break;

                case 'full-info':
                    $fields[] = Input::make("blocks.{$block->id}.content.title")
                        ->title('Title')
                        ->value($content['title'] ?? '');
                    $fields[] = TextArea::make("blocks.{$block->id}.content.description")
                        ->title('Description')
                        ->rows(4)
                        ->value($content['description'] ?? '');
                    $fields[] = Upload::make("blocks.{$block->id}.content.image")
                        ->title('Image')
                        ->maxFiles(1)
                        ->value($content['image'] ?? []);
                    break;

                case 'gallery-4':
                    $fields[] = Upload::make("blocks.{$block->id}.content.images")
                        ->title('Images (max 4)')
                        ->maxFiles(4)
                        ->value($content['images'] ?? []);
                    break;

                case 'mini-info':
                    $fields[] = Input::make("blocks.{$block->id}.content.title1")
                        ->title('Title 1')
                        ->value($content['title1'] ?? '');
                    $fields[] = TextArea::make("blocks.{$block->id}.content.description1")
                        ->title('Description 1')
                        ->rows(5)
                        ->value($content['description1'] ?? '');
                    $fields[] = Input::make("blocks.{$block->id}.content.title2")
                        ->title('Title 2')
                        ->value($content['title2'] ?? '');
                    $fields[] = TextArea::make("blocks.{$block->id}.content.description2")
                        ->title('Description 2')
                        ->rows(5)
                        ->value($content['description2'] ?? '');
                    break;

                case 'info-2photos':
                    $fields[] = Input::make("blocks.{$block->id}.content.title")
                        ->title('Title')
                        ->value($content['title'] ?? '');
                    $fields[] = TextArea::make("blocks.{$block->id}.content.description")
                        ->title('Description')
                        ->rows(3)
                        ->value($content['description'] ?? '');
                    $fields[] = Upload::make("blocks.{$block->id}.content.images")
                        ->title('Images (max 2)')
                        ->maxFiles(2)
                        ->value($content['images'] ?? []);
                    break;

                case 'reels':
                    $fields[] = Input::make("blocks.{$block->id}.content.vimeo_frame")
                        ->title('Vimeo Frame')
                        ->value($content['vimeo_frame'] ?? '');
                    break;
            }

            $accordionItems["{$blockTitle} #" . ($index + 1)] = Layout::rows($fields);
        }

        return $accordionItems;
    }
    public function addBlock(Request $request)
    {
        $type = $request->get('type', 'gallery-3');

        $initialContent = match ($type) {
            'gallery-3' => ['title' => '', 'images' => []],
            'full-image' => ['alt' => '', 'image' => []],
            'full-info' => ['title' => '', 'description' => '', 'image' => []],
            'gallery-4' => ['images' => []],
            'mini-info' => ['title1' => '', 'description1' => '', 'title2' => '', 'description2' => ''],
            'info-2photos' => ['title' => '', 'description' => '', 'images' => []],
            'reels' => ['vimeo_frame' => ''],
            default => []
        };

        WorkBlock::create([
            'work_id' => $this->work->id,
            'type' => $type,
            'content' => $initialContent,
            'order' => WorkBlock::where('work_id', $this->work->id)->count(),
        ]);

        $blockTitle = match ($type) {
            'gallery-3' => 'Gallery (3 photos)',
            'full-image' => 'Full Image',
            'full-info' => 'Full Info Block',
            'gallery-4' => 'Gallery (4 photos)',
            'mini-info' => 'Mini Info Block',
            'info-2photos' => 'Info Block (2 photos)',
            'reels' => 'Reels',
            default => 'Content Block'
        };
        $blocksData = $request->input('blocks', []);
        foreach ($blocksData as $blockId => $blockData) {
            $block = WorkBlock::find($blockId);
            if ($block) {
                $block->update([
                    'content' => $blockData['content'] ?? [],
                    'order' => $blockData['order'] ?? $block->order
                ]);
            }
        }
        Toast::info($blockTitle . ' added!');
        return back();
    }

    public function removeBlock(Request $request)
    {
        $blockId = $request->get('block_id');
        WorkBlock::where('id', $blockId)->delete();

        Toast::info('Block removed!');
        return back();
    }

    public function saveWork(Request $request)
    {
        try {
            $workData = $request->input('work', []);
            $seoData = $request->input('seo', []);
            $blocksData = $request->input('blocks', []);
            if (empty($seoData['meta_title']) && !empty($workData['title'])) {
                $seoData['meta_title'] = $workData['title'];
            }
            if (empty($seoData['meta_description']) && !empty($workData['description'])) {
                $seoData['meta_description'] = $workData['description'];
            }
            if (empty($seoData['og_description']) && !empty($workData['description'])) {
                $seoData['og_description'] = $workData['description'];
            }
            if (empty($seoData['twitter_description']) && !empty($workData['description'])) {
                $seoData['twitter_description'] = $workData['description'];
            }
            if (empty($seoData['og_image']) && !empty($workData['preview'])) {
                $preview = is_array($workData['preview']) ? end($workData['preview']) : $workData['preview'];
                if ($preview) {
                    $seoData['og_image'] = $preview;
                }
            }

            // Обработка video_file - берем только последний загруженный файл
            if (isset($workData['video_file']) && is_array($workData['video_file'])) {
                $workData['video_file'] = !empty($workData['video_file']) ? end($workData['video_file']) : null;
            }



            // Сохраняем работу
            $this->work->fill($workData)->save();

            // Сохраняем блоки
            foreach ($blocksData as $blockId => $blockData) {
                $block = WorkBlock::find($blockId);
                if ($block) {
                    $block->update([
                        'content' => $blockData['content'] ?? [],
                        'order' => $blockData['order'] ?? $block->order
                    ]);
                }
            }

            // Сохраняем SEO
            if ($this->work->seo) {
                $this->work->seo->update($seoData);
            } else {
                SeoData::create(array_merge(
                    [
                        'page_type' => Work::class,
                        'page_id' => $this->work->id
                    ],
                    $seoData
                ));
            }

            Toast::success('Work saved!');
            return redirect()->route('platform.work.list');
        } catch (\Exception $e) {
            Toast::error('Error: ' . $e->getMessage());
            return back();
        }
    }

    // Новый метод для обновления порядка блоков
    public function updateBlockOrder(Request $request, $workId)
    {
        try {
            $orderData = $request->get('block_order', []);

            foreach ($orderData as $index => $blockId) {
                WorkBlock::where('id', $blockId)
                    ->where('work_id', $workId)
                    ->update(['order' => $index]);
            }

            return response()->json(['success' => true]);
        } catch (\Exception $e) {
            return response()->json(['success' => false, 'error' => $e->getMessage()], 500);
        }
    }


    // Метод для пересчета порядка
    private function reorderBlocks()
    {
        $blocks = WorkBlock::where('work_id', $this->work->id)
            ->orderBy('order')
            ->orderBy('updated_at')
            ->get();

        foreach ($blocks as $index => $block) {
            $block->update(['order' => $index]);
        }
    }


    public function remove()
    {
        $this->work->delete();
        Toast::info('Work deleted');
        return redirect()->route('platform.work.list');
    }
}
