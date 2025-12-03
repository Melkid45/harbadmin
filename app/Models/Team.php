<?php

namespace App\Models;

use App\Traits\HasAttachments;
use Illuminate\Database\Eloquent\Model;
use Orchid\Attachment\Attachable;
use Orchid\Screen\AsSource;

class Team extends Model
{
    use AsSource, Attachable, HasAttachments;

    /**
    *
    *
    * @var array
    */

    protected $table = 'team_block';
    protected $fillable = [
        'name',
        'job',
        'photo',
        'order_column',
    ];
    public function scopeOrdered($query)
    {
        return $query->orderBy('order_column');
    }
}
