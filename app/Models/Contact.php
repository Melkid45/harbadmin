<?php

namespace App\Models;

use App\Models\Concerns\HasSeoData;
use Illuminate\Database\Eloquent\Model;
use Orchid\Screen\AsSource;
class Contact extends Model
{
    use AsSource, HasSeoData;

    protected $table = 'contact';

    protected $fillable = [
        'first_number',
        'second_number',
        'email',
        'twitter',
        'instagram',
        'youtube',
        'address',
        'iframe_card',
    ];
}
