<?php

namespace App\Models;

use App\Models\Concerns\HasSeoData;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Log;
use Orchid\Attachment\Attachable;
use Orchid\Screen\AsSource;
use App\Traits\HasAttachments;

class Hero extends Model
{
    use AsSource, Attachable, HasAttachments, HasSeoData;
    protected $table = 'hero_block';

    protected $fillable = [
        'title',
        'description',
        'video',
    ];
}
