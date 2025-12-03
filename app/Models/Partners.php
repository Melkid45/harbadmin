<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Orchid\Attachment\Attachable;
use Orchid\Screen\AsSource;
use App\Traits\HasAttachments;
class Partners extends Model
{
    use AsSource, Attachable, HasAttachments;

    protected $table = 'partners_block';
    
    protected $fillable = [
        'name',
        'logo',
        'link',
        'visible_home',
        'visible_about',
        'order_column',
    ];
    protected $casts = [
        'visible_home' => 'boolean',
        'visible_about' => 'boolean',
    ];
    public function scopeOrdered($query)
    {
        return $query->orderBy('order_column');
    }
}