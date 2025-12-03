<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Orchid\Screen\AsSource;

class Skills extends Model
{
    

    use AsSource;

    protected $fillable = [
        'title',
        'accordion'
    ];
    protected $casts = [
        'accordion' => 'array'
    ];
}
