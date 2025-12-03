<?php

namespace App\Models;

use App\Traits\HasAttachments;
use Illuminate\Database\Eloquent\Model;
use Orchid\Attachment\Attachable;
use Orchid\Screen\AsSource;

class Celebritie extends Model
{

    use AsSource, Attachable, HasAttachments;
    protected $table = 'celebrities';
    protected $fillable = [
        'name',
        'description',
        'photo',
        'link',
        'order_column',
    ];
    public function scopeOrdered($query)
    {
        return $query->orderBy('order_column');
    }
}
