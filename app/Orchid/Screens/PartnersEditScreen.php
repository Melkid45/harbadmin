<?php

namespace App\Orchid\Screens;

use App\Models\Partners;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\FacadesLog;
use Orchid\Screen\Actions\Button;
use Orchid\Screen\Fields\Input;
use Orchid\Screen\Fields\Upload;
use Orchid\Screen\Fields\CheckBox;
use Orchid\Screen\Screen;
use Orchid\Support\Facades\Alert;
use Orchid\Support\Facades\Layout;
use Orchid\Support\Facades\Toast;

class PartnersEditScreen extends Screen
{
    /**
     * Fetch data to be displayed on the screen.
     *
     * @var Partners
     */
    public $partner;

    /**
     * Query data.
     *
     * @param Partners $work
     *
     * @return array
     */
    public function query(Partners $partner): iterable
    {
        // Для отладки
        Log::debug('Query partner:', [
            'id' => $partner->id,
            'exists' => $partner->exists,
            'name' => $partner->name
        ]);

        if ($partner->exists) {
            $partner->load('attachments');
        }

        return [
            'partner' => $partner
        ];
    }

    /**
     * The name of the screen displayed in the header.
     *
     * @return string|null
     */
    public function name(): ?string
    {
        return $this->partner->exists ? 'Edit partner' : 'Creating a new partner';
    }

    /**
     * The screen's action buttons.
     *@return Link[]
     * @return \Orchid\Screen\Action[]
     */
    public function commandBar(): iterable
    {
        return [
            Button::make('Create partner')
                ->icon('pencil')
                ->method('createOrUpdate')
                ->canSee(!$this->partner->exists),

            Button::make('Update partner')
                ->icon('note')
                ->method('createOrUpdate')
                ->canSee($this->partner->exists),

            Button::make('Remove')
                ->icon('trash')
                ->method('remove')
                ->canSee($this->partner->exists),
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
                Input::make('partner.name')
                    ->title('Name')
                    ->placeholder('Type name partner')
                    ->value($this->partner->name), // Установите значение

                Input::make('partner.link')
                    ->title('Partner Link')
                    ->placeholder('https://example.com')
                    ->value($this->partner->link), // Установите значение

                Upload::make('partner.logo')
                    ->targetId()
                    ->title('Partner Logo')
                    ->maxFiles(1)
                    ->value($this->partner->logo), // Установите значение

                CheckBox::make('partner.visible_home')
                    ->placeholder('Visible on Home Page')
                    ->value($this->partner->visible_home), // Установите значение

                CheckBox::make('partner.visible_about')
                    ->placeholder('Visible on About Page')
                    ->value($this->partner->visible_about), // Установите значение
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
    // Простая отладка
    Log::debug('SAVE METHOD CALLED FOR PARTNER: ' . $this->partner->id);
    Log::debug('Request data:', $request->all());

    // Базовые правила
    $data = $request->validate([
        'partner.name' => 'required',
        'partner.link' => 'nullable|url',
    ]);

    $partnerData = $data['partner'];

    // Обработка лого
    if ($request->has('partner.logo')) {
        $logoData = $request->input('partner.logo');
        if (is_array($logoData) && !empty($logoData)) {
            $partnerData['logo'] = $logoData[0];
        } else {
            $partnerData['logo'] = $logoData;
        }
    }

    // Обработка чекбоксов - ИСПРАВЛЕНО!
    $partnerData['visible_home'] = $request->input('partner.visible_home') === 'on' ? 1 : 0;
    $partnerData['visible_about'] = $request->input('partner.visible_about') === 'on' ? 1 : 0;

    // Сохраняем
    if ($this->partner->exists) {
        $this->partner->update($partnerData);
    } else {
        $this->partner = Partners::create($partnerData);
    }

    // Синхронизация attachments для лого
    if ($request->has('partner.logo')) {
        $this->partner->attachment()->sync($request->input('partner.logo', []));
    }

    Toast::info('Partner saved!');
    return redirect()->route('platform.partners.list');
}

    /**
     * @return \Illuminate\Http\RedirectResponse
     */
    public function remove()
    {
        $this->partner->delete();

        Toast::info('You have successfully deleted the partner.');

        return redirect()->route('platform.partners.list');
    }
}
