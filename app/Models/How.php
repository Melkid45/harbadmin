<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Orchid\Screen\AsSource;

class How extends Model
{
    use AsSource;
    protected $table = 'howwork';
    protected $fillable = [
        'title',
        'list'
    ];
    protected $casts = [
        'list' => 'array'
    ];
}
