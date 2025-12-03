<?php

namespace App\Orchid\Screens;

use Orchid\Screen\Screen;
use Orchid\Screen\Fields\Input;
use Orchid\Screen\Fields\TextArea;
use Orchid\Support\Facades\Layout;
use Orchid\Screen\Actions\Button;
use Illuminate\Http\Request;
use App\Models\Contact;
use App\Models\SeoData;
use App\Orchid\Layouts\SeoLayout;
use Illuminate\Support\Facades\Log;
use Orchid\Support\Facades\Toast;

class ContactEditScreen extends Screen
{
    /**
     * Fetch data to be displayed on the screen.
     *
     * @return array
     */
    public function query(): iterable
    {
        // Получаем первую запись контактов или создаем новую
        $contact = Contact::firstOrNew([]);

        return [
            'contact' => $contact,
            'seo' => $contact ? $contact->getSeoData() : null
        ];
    }

    /**
     * The name of the screen displayed in the header.
     *
     * @return string|null
     */
    public function name(): ?string
    {
        return 'Edit Contact';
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
                ->icon('bs.arrow-clockwise')
                ->method('clear')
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
        return [
                'Contact' => Layout::rows([
                    Input::make('contact.first_number')
                        ->title('First phone')
                        ->placeholder('+7 (XXX) XXX-XX-XX'),

                    Input::make('contact.second_number')
                        ->title('Second Phone')
                        ->placeholder('+7 (XXX) XXX-XX-XX'),
                    Input::make('contact.email')
                        ->title('Email')
                        ->type('email')
                        ->placeholder('example@domain.com'),
                    Input::make('contact.twitter')
                        ->title('Twitter')
                        ->placeholder('https://twitter.com/username'),

                    Input::make('contact.instagram')
                        ->title('Instagram')
                        ->placeholder('https://instagram.com/username'),

                    Input::make('contact.youtube')
                        ->title('YouTube')
                        ->placeholder('https://youtube.com/c/username'),
                    TextArea::make('contact.address')
                        ->title('Address')
                        ->placeholder('Город, улица, дом, офис')
                        ->rows(3),
                    TextArea::make('contact.iframe_card')
                        ->title('Iframe')
                        ->placeholder('<iframe src="..." width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy"></iframe>')
                        ->rows(5)

                ]),
                'SEO' => new SeoLayout,

        ];
    }

    /**
     * Сохранение данных контактов
     *
     * @param Request $request
     * @return \Illuminate\Http\RedirectResponse
     */
    public function save(Request $request)
    {
        $request->validate([
            'contact.email' => 'required|nullable|email',
            'contact.first_number' => 'required|nullable|string|max:20',
            'contact.second_number' => 'required|nullable|string|max:20',
            'contact.twitter' => 'required|nullable|url',
            'contact.instagram' => 'required|nullable|url',
            'contact.youtube' => 'required|nullable|url',
            'contact.iframe_card' => 'required|string',
            'contact.address' => 'required|string|max:255',
        ]);

        // Находим или создаем запись контактов
        $contact = Contact::firstOrNew([]);
        $contact->fill($request->get('contact'));
        $contact->save();
        if ($contact->seo) {
            $contact->seo->update($request->input('seo', []));
        } else {
            $seoData = array_merge(
                ['page_type' => Contact::class, 'page_id' => $contact->id],
                $request->input('seo', [])
            );
            SeoData::create($seoData);
        }
        Toast::success('Contact`s succesfuly save!');
        return redirect()->route('platform.contact');
    }

    /**
     * Сброс формы
     *
     * @return \Illuminate\Http\RedirectResponse
     */
    public function clear()
    {
        return redirect()->route('platform.contact');
    }
}
