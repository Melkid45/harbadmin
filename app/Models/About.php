<?php

namespace App\Models;

use App\Models\Concerns\HasSeoData;
use Illuminate\Database\Eloquent\Model;
use Orchid\Screen\AsSource;

class About extends Model
{

    use AsSource, HasSeoData;
    protected $table = 'about';
    protected $fillable = [
        'title',
        'description',
        'attr',
    ];
    protected $casts = [
        'attr' => 'array'
    ];
}
