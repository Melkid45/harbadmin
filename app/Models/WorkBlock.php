<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Work;
use App\Traits\HasAttachments;
use Orchid\Attachment\Attachable;
use Orchid\Screen\AsSource;

class WorkBlock extends Model
{
    use AsSource, Attachable, HasAttachments;
    protected $fillable = ['work_id', 'type', 'content', 'order'];

    protected $casts = [
        'content' => 'array',
    ];

    public function work()
    {
        return $this->belongsTo(Work::class);
    }
}