<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Orchid\Screen\AsSource;
use App\Models\Concerns\HasSeoData;
use Orchid\Attachment\Models\Attachment;
use App\Traits\HasAttachments;
use Orchid\Attachment\Attachable;
class EU extends Model
{
    use AsSource,HasSeoData,Attachable, HasAttachments;
    public $table = 'eu_projects';
    public $fillable = [
        'title',
        'description',
        'title_about',
        'about_element',
        'logo_table',
    ];
    public $casts = [
        'about_element' => 'array',
        'logo_table' => 'array',
    ];
}
