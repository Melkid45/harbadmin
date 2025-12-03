<?php

namespace App\Http\Controllers;

use App\Models\About;
use App\Models\Celebritie;
use App\Models\Contact;
use App\Models\Team;
use App\Models\How;
use App\Models\Founder;
use App\Models\Hero;
use App\Models\Partners;
use App\Models\Services;
use App\Models\ServicesContent;
use App\Models\Skills;
use App\Models\Together;
use App\Models\Work;
use App\Models\WorkCategory;
use App\Models\WorksContent;
use App\Models\EU;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Orchid\Attachment\Models\Attachment;

class PageController extends Controller
{

    // Home
    public function home(Request $request)
    {
        $about = About::first();
        $partners = Partners::all()->map(function ($partner) {
            $partner->logo_url = $partner->getMediaUrl('logo');
            return $partner;
        });
        $team = Partners::all()->map(function ($team) {
            $team->photo_url = $team->getMediaUrl('photo');
            return $team;
        });
        $together = Together::first();
        $services = Services::latest()->get()->map(function ($services) {
            $services->preview_url = $services->getMediaUrl('preview');
            $services->video_url = $services->getMediaUrl('video');
            return $services;
        });
        $celebrities = Celebritie::latest()->get()->map(function ($celebrities) {
            $celebrities->photo = $celebrities->getMediaUrl('photo');
            return $celebrities;
        });
        $mainCategory = $request->get('main_category');
        $subCategory  = $request->get('sub_category');
        $query = Work::where('visible_home', true)->orderBy('order_column');
        if ($mainCategory) {
            $query->whereJsonContains('main_category', $mainCategory);
        }

        if ($subCategory) {
            $query->whereJsonContains('sub_category', $subCategory);
        }

        $works = $query->get()->map(function ($work) {
            $work->preview_url = $work->getMediaUrl('preview');
            $work->video_url   = $work->getMediaUrl('video_file');
            return $work;
        });

        $categories = WorkCategory::all();
        if ($request->ajax()) {
            return view('app.components.works-list', compact('works'))->render();
        }
        $services_content = ServicesContent::first();
        $works_content = WorksContent::first();
        $how = How::first();
        $hero = Hero::first();
        $seoData = $hero ? $hero->getSeoData() : null;
        $hero->withMedia(['video']);
        return view('app.home', compact('hero', 'together', 'about', 'team', 'celebrities',  'works', 'how', 'partners', 'services', 'categories', 'mainCategory', 'subCategory', 'services_content', 'works_content', 'seoData'));
    }
    // About
    public function about()
    {
        $about = About::first();
        $skills = Skills::first();
        $team = Team::all()->map(function ($team) {
            $team->photo_url = $team->getMediaUrl('photo');
            return $team;
        });
        $partners = Partners::all()->map(function ($partner) {
            $partner->logo_url = $partner->getMediaUrl('logo');
            return $partner;
        });
        $works = Work::inRandomOrder()->take(2)->get()->map(function ($work) {
            $work->preview_url = $work->getMediaUrl('preview');
            $work->video_url = $work->getMediaUrl('video_file');
            return $work;
        });
        $founder = Founder::first();
        $how = How::first();
        $founder->signature_url = $founder->getMediaUrl('signature');
        $founder->photo_url = $founder->getMediaUrl('photo');
        $seoData = $about ? $about->getSeoData() : null;
        return view('app.about', compact('about', 'team', 'skills', 'partners', 'founder', 'works', 'how', 'seoData'));
    }

    // Contact
    public function contact()
    {
        $contact = Contact::first();
        $seoData = $contact ? $contact->getSeoData() : null;
        return view('app.contact', compact('contact', 'seoData'));
    }


    // Works
    public function works(Request $request)
    {
        $mainCategory = $request->get('main_category');
        $subCategory  = $request->get('sub_category');
        $query = Work::latest();

        if ($mainCategory) {
            $query->whereJsonContains('main_category', $mainCategory);
        }

        if ($subCategory) {
            $query->whereJsonContains('sub_category', $subCategory);
        }

        $works = $query->get()->map(function ($work) {
            $work->preview_url = $work->getMediaUrl('preview');
            $work->video_url   = $work->getMediaUrl('video_file');
            return $work;
        });

        $categories = WorkCategory::all();
        $works_content = WorksContent::first();

        $seoData = $works_content ? $works_content->getSeoData() : null;

        if ($request->ajax()) {
            return view('app.components.works-list', compact('works'))->render();
        }

        return view('app.works', compact('works', 'mainCategory', 'subCategory', 'categories', 'works_content', 'seoData'));
    }
    public function workShow(Work $work)
    {
        $work = Work::with(['blocks' => function ($query) {
            $query->orderBy('order');
        }])->findOrFail($work->id);

        if (!$work->relationLoaded('blocks') || $work->blocks === null) {
            $work->setRelation('blocks', collect());
        }

        $work->preview_url = $work->getMediaUrl('preview');
        $work->video_url = $work->getMediaUrl('video_file');
        $seoData = $work ? $work->getSeoData() : null;

        $work->vimeo_id = $work->vimeo_id;

        $works = Work::where('id', '!=', $work->id)
            ->inRandomOrder()
            ->take(2)
            ->get()
            ->map(function ($workItem) {
                $workItem->preview_url = $workItem->getMediaUrl('preview');
                $workItem->video_url = $workItem->getMediaUrl('video_file');
                return $workItem;
            });

        $selectedTeamNames = $work->team_choose;
        $teams = Team::whereIn('name', $selectedTeamNames)
            ->select('name', 'job', 'photo')
            ->get()
            ->map(function ($team) {
                $team->photo_url = $team->getMediaUrl('photo');
                return $team;
            });

        return view('app.work-show', compact('work', 'works', 'teams', 'seoData'));
    }

    public function servicesShow(Services $services, Request $request)
    {
        $services->preview_url = $services->getMediaUrl('preview');
        $services->video_url   = $services->getMediaUrl('video');
        $query = Work::latest();
        $works = $query->get()->map(function ($work) {
            $work->preview_url = $work->getMediaUrl('preview');
            $work->video_url   = $work->getMediaUrl('video_file');
            return $work;
        });
        $celebrities = Celebritie::latest()->get()->map(function ($celebrities) {
            $celebrities->photo = $celebrities->getMediaUrl('photo');
            return $celebrities;
        });
        $together = Together::first();
        $services_content = ServicesContent::first();
        $categories = WorkCategory::all();
        $seoData = $services ? $services->getSeoData() : null;
        if ($request->ajax()) {
            return view('app.components.works-list', compact('works'))->render();
        }

        return view('app.services-show', compact('services', 'works', 'celebrities', 'together', 'categories', 'services_content', 'seoData'));
    }



    public function services()
    {
        $services = Services::latest()->get()->map(function ($services) {
            $services->preview_url = $services->getMediaUrl('preview');
            $services->video_url = $services->getMediaUrl('video');
            return $services;
        });
        $works = Work::inRandomOrder()->take(2)->get()->map(function ($work) {
            $work->preview_url = $work->getMediaUrl('preview');
            $work->video_url = $work->getMediaUrl('video_file');
            return $work;
        });
        $services_content = ServicesContent::first();
        $seoData = $services_content ? $services_content->getSeoData() : null;
        return view('app.services', compact('services', 'works', 'services_content', 'seoData'));
    }
    public function eu()
    {
        $eu = EU::first();
        $seoData = $eu ? $eu->getSeoData() : null;
        $together = Together::first();
        return view('app.eu', compact('together', 'eu', 'seoData'));
    }
}
