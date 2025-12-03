<?php

namespace App\Models;

use App\Models\Concerns\HasSeoData;
use Illuminate\Database\Eloquent\Model;
use Orchid\Screen\AsSource;

class WorksContent extends Model
{
    use AsSource, HasSeoData;
    protected $table = 'works_content';
    protected $fillable = [
        'title',
        'description'
    ];
}
