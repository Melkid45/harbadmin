<?php

namespace App\Models;

use App\Models\Concerns\HasSeoData;
use Illuminate\Database\Eloquent\Model;
use Orchid\Screen\AsSource;

class ServicesContent extends Model
{
    use AsSource, HasSeoData;
    protected $table = 'services_content';
    protected $fillable = [
        'title',
        'description'
    ];
}
