<?php

namespace App\Http\Controllers;

use App\Models\Work;

class WorkController extends Controller
{
    /**
     * Display homepage with works
     */
    public function home()
    {
        $works = Work::latest()->get();
        $works->each(function ($work) {
            if ($work->preview) {
                $attachment = \Orchid\Attachment\Models\Attachment::find($work->preview);
                if ($attachment) {
                    $work->preview_image_url = url($attachment->url); // Абсолютный URL
                    $work->preview_image_alt = $work->title;
                }
            }
            if ($work->video_file) {
                $attachment = \Orchid\Attachment\Models\Attachment::find($work->video_file);
                if ($attachment) {
                    $work->video_attachment_url = url($attachment->url); // Абсолютный URL
                    $work->video_attachment_mime = $attachment->mime;
                }
            }
        });
        return view('app.home', compact('works'));
    }

    /**
     * Display a listing of all works
     */
    public function index()
    {
        $works = Work::with(['previewImage', 'videoAttachment'])
            ->latest()
            ->get();

        return view('works.index', compact('works'));
    }

    /**
     * Display the specified work
     */
    public function show(Work $work)
    {
        $work->load(['previewImage', 'videoAttachment', 'attachments']);

        return view('works.show', compact('work'));
    }
}
