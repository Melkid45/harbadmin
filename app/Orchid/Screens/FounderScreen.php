<?php

namespace App\Orchid\Screens;

use App\Models\Founder;
use App\Orchid\Layouts\TabAboutLayout;
use Illuminate\Http\Request;
use Orchid\Screen\Actions\Button;
use Orchid\Screen\Fields\Input;
use Orchid\Screen\Fields\TextArea;
use Orchid\Screen\Fields\Upload;
use Orchid\Screen\Screen;
use Orchid\Support\Facades\Alert;
use Orchid\Support\Facades\Layout;
use Orchid\Support\Facades\Toast;

class FounderScreen extends Screen
{
    /**
     * Fetch data to be displayed on the screen.
     *
     * @return array
     */
    public $founder;

    public function query(Founder $founder): iterable
    {
        $this->founder = Founder::firstOrNew();
        $this->founder->load('attachments');

        return [
            'founder' => $this->founder
        ];
    }

    /**
     * The name of the screen displayed in the header.
     *
     * @return string|null
     */
    public function name(): ?string
    {
        return 'Founder';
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
            TabAboutLayout::class,
            Layout::rows([
                Input::make('founder.title')
                    ->title('Title')
                    ->placeholder('Type title'),
                TextArea::make('founder.description')
                    ->title('Description')
                    ->rows(5)
                    ->placeholder('Type description'),
                Upload::make('founder.signature')
                    ->maxFiles(1)
                    ->title('Signature'),
                Upload::make('founder.photo')
                    ->maxFiles(1)
                    ->title('Photo'),
            ])->title('Founder block')
        ];
    }
    public function UpdateOrCreate(Request $request)
    {
        $validated = $request->validate([
            'founder.title' => 'required|string|max:255',
            'founder.description' => 'required|string|max:255',
            'founder.signature' => 'required|nullable|array',
            'founder.photo' => 'required|nullable|array',
        ]);

        $founderDate = $validated['founder'];

        if (isset($founderDate['signature']) && is_array($founderDate['signature'])) {
            $founderDate['signature'] = !empty($founderDate['signature']) ? $founderDate['signature'][0] : null;
        }

        if (isset($founderDate['photo']) && is_array($founderDate['photo'])) {
            $founderDate['photo'] = !empty($founderDate['photo']) ? $founderDate['photo'][0] : null;
        }

        $this->founder->fill($founderDate)->save();
        Toast::info('Successfully');

        return redirect()->route('platform.founder');
    }
}
