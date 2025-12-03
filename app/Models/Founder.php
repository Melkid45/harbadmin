<?php

namespace App\Models;

use App\Traits\HasAttachments;
use Illuminate\Database\Eloquent\Model;
use Orchid\Attachment\Attachable;
use Orchid\Screen\AsSource;

class Founder extends Model
{
    
    use AsSource, Attachable, HasAttachments;
    protected $table = 'founder';
    protected $fillable = [
        'title',
        'description',
        'signature',
        'photo',
    ];
}
