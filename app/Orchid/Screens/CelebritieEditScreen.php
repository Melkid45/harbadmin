<?php

namespace App\Orchid\Screens;

use App\Models\Celebritie;
use App\Models\Work;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Orchid\Screen\Fields\Input;
use Orchid\Screen\Fields\Quill;
use Orchid\Screen\Fields\Relation;
use Orchid\Screen\Fields\TextArea;
use Orchid\Screen\Fields\Upload;
use Orchid\Support\Facades\Layout;
use Orchid\Screen\Actions\Button;
use Orchid\Screen\Fields\Cropper;
use Orchid\Screen\Fields\Select;
use Orchid\Screen\Screen;
use Orchid\Support\Facades\Alert;
use Orchid\Support\Facades\Toast;

class CelebritieEditScreen extends Screen
{


    /**
     * Query data.
     *
     *
     * @return array
     */
    public $celebrities;
    public function query(Celebritie $celebrities): array
    {
        $celebrities->load('attachments');
        $this->celebrities = $celebrities;

        return [
            'celebrities' => $celebrities
        ];
    }

    /**
     * The name is displayed on the user's screen and in the headers
     */
    public function name(): ?string
    {
        return $this->celebrities->exists ? 'Edit celebritie' : 'Creating a new celebritie';
    }

    /**
     * The description is displayed on the user's screen under the heading
     */
    public function description(): ?string
    {
        return "Celebrities";
    }

    /**
     * Button commands.
     *
     * @return Link[]
     */
    public function commandBar(): array
    {
        return [
            Button::make('Create celebritie')
                ->icon('pencil')
                ->method('createOrUpdate')
                ->canSee(!$this->celebrities->exists),

            Button::make('Update')
                ->icon('note')
                ->method('createOrUpdate')
                ->canSee($this->celebrities->exists),

            Button::make('Remove')
                ->icon('trash')
                ->method('remove')
                ->canSee($this->celebrities->exists),
        ];
    }

    /**
     * Views.
     *
     * @return Layout[]
     */
    public function layout(): array
    {

        $works = Work::pluck('title', 'title')->toArray();
        return [
            Layout::rows([
                Input::make('celebrities.name')
                    ->title('Name')
                    ->placeholder('Name'),
                TextArea::make('celebrities.description')
                    ->title('Description')
                    ->rows(3)
                    ->maxlength(200)
                    ->placeholder('Brief description for preview'),
                Upload::make('celebrities.photo')
                    ->targetId()
                    ->title('Celebritie photo'),
                Select::make('celebrities.link')->title('Work link')->options($works)->value($this->work->main_category ?? ''),
            ])
        ];
    }

    /**
     * @param \Illuminate\Http\Request $request
     *
     * @return \Illuminate\Http\RedirectResponse
     */
    public function createOrUpdate(Request $request)
    {
        $validated = $request->validate([
            'celebrities.name' => 'required|string|max:255',
            'celebrities.description' => 'required|nullable|string',
            'celebrities.photo' => 'nullable|array',
            'celebrities.link' => 'string|nullable|required',
        ]);

        $celebritieData = $validated['celebrities'];

        if (isset($celebritieData['photo']) && is_array($celebritieData['photo'])) {
            $celebritieData['photo'] = !empty($celebritieData['photo']) ? $celebritieData['photo'][0] : null;
        }

        $this->celebrities->fill($celebritieData)->save();
        Alert::info('You have successfully created a celebritie.');

        return redirect()->route('platform.celebrities.list');
    }

    /**
     * @return \Illuminate\Http\RedirectResponse
     */
    public function remove()
    {
        $this->celebrities->delete(); // 👈 Исправь на celebritie

        Toast::info('You have successfully deleted the celebritie.');

        return redirect()->route('platform.celebrities.list');
    }
}
