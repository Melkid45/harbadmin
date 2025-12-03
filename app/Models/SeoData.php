<?php
// app/Models/SeoData.php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Orchid\Attachment\Attachable;
use Orchid\Filters\Filterable;

class SeoData extends Model
{
    use HasFactory, Attachable, Filterable;

    protected $fillable = [
        'page_type',
        'page_id',
        'meta_description',
        'meta_keywords',
        'og_description',
        'og_image',
        'twitter_description',
        'meta_title',
    ];

    protected $casts = [
        'og_image' => 'array',
    ];

    public function page()
    {
        return $this->morphTo('page', 'page_type', 'page_id');
    }

    public static function getForPage($pageType, $pageId = null)
    {
        return static::firstOrCreate([
            'page_type' => $pageType,
            'page_id' => $pageId
        ]);
    }

    public function getOgImageUrlAttribute()
    {
        // Если это массив от Orchid Upload
        if (is_array($this->og_image) && !empty($this->og_image[0])) {
            $attachment = \Orchid\Attachment\Models\Attachment::find($this->og_image[0]);
            return $attachment ? $attachment->url() : null;
        }

        // Если строка - просто путь
        if (is_string($this->og_image) && $this->og_image) {
            return asset($this->og_image);
        }

        return asset('/images/default-preview.jpg');
    }

}
