<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Orchid\Screen\AsSource;

class WorkCategory extends Model
{
    use AsSource;
    protected $fillable = ['name', 'subcategories'];

    protected $casts = [
        'subcategories' => 'array', // JSON поле
    ];
}
