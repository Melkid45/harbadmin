<?php

namespace App\Orchid\Screens;

use App\Models\Team;
use Orchid\Screen\Actions\Button;
use Orchid\Screen\Fields\Input;
use Orchid\Screen\Fields\Upload;
use Orchid\Screen\Screen;
use Orchid\Support\Facades\Layout;
use Illuminate\Http\Request;
use Orchid\Alert\Toast as AlertToast;
use Orchid\Support\Facades\Alert;
use Orchid\Support\Facades\Toast;

class TeamEditScreen extends Screen
{

    /**
     * @var Team
     */
    public $team;


    /**
     * Fetch data to be displayed on the screen.
     *
     * @param Team $team
     * @return array
     */
    public function query(Team $team): iterable
    {
        $team->load('attachments');

        return [
            'team' => $team
        ];
    }

    /**
     * The name of the screen displayed in the header.
     *
     * @return string|null
     */
    public function name(): ?string
    {
        return $this->team->exists ? 'Edit Team Member' : 'Creating a new Team Member';
    }

    /**
     * The screen's action buttons.
     *
     * @return \Orchid\Screen\Action[]
     */
    public function commandBar(): iterable
    {
        return [
            Button::make('Create team member')
            ->icon('pencil')
            ->method('CreateOrUpdate')
            ->canSee(!$this->team->exists),

            Button::make('Update')
            ->icon('note')
            ->method('CreateOrUpdate')
            ->canSee($this->team->exists),

            Button::make('Remove')
            ->icon('trash')
            ->method('remove')
            ->canSee($this->team->exists),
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
                Input::make('team.name')
                ->title('Name')
                ->placeholder('Name team member'),
                Input::make('team.job')
                ->title('Job')
                ->placeholder('Job team member'),
                Upload::make('team.photo')
                ->title('Photo')
                ->placeholder('Photo team member')
                ->maxFiles(1),
            ])
        ];
    }

    /** 
     * 
     * @param \Illuminate\Http\Request $request
     * @return \Illuminate\Http\RedirectResponse
     * 
    */

    public function CreateOrUpdate (Request $request) {
        $validate = $request->validate([
            'team.name' => 'string|max:255|required',
            'team.job' => 'string|max:255|required',
            'team.photo' => 'nullable|array',
        ]);

        $teamData = $validate['team'];

        if (isset($teamData['photo']) && is_array($teamData['photo'])) {
            $teamData['photo'] = !empty($teamData['photo']) ? $teamData['photo'][0] : null;
        }

        $this->team->fill($teamData)->save();
        Toast::info('You have successfully created a team member.');
        return redirect()->route('platform.teams.list');
    }

    /**
     * @return \Illuminate\Http\RedirectResponse
     */
    public function remove()
    {
        $this->team->delete();

        Toast::info('You have successfully deleted the team member.');

        return redirect()->route('platform.teams.list');
    }
}
