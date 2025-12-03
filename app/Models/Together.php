<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Orchid\Screen\AsSource;

class Together extends Model
{
    

    use AsSource;
    protected $table = 'together';
    protected $fillable = [
        'title',
        'list_elements'
    ];
    protected $casts = [
        'list_elements' => 'array'
    ];
}
