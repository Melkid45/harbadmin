<?php

namespace App\Models;

use App\Models\Concerns\HasSeoData;
use App\Traits\HasAttachments;
use Illuminate\Database\Eloquent\Model;
use Orchid\Attachment\Attachable;
use Orchid\Attachment\Models\Attachment;
use Orchid\Screen\AsSource;
use Spatie\MediaLibrary\InteractsWithMedia;
use Spatie\MediaLibrary\HasMedia;

class Services extends Model
{

    use AsSource, Attachable, HasAttachments, HasSeoData;

    protected $fillable = [
        'title',
        'description',
        'preview',
        'video',
        'children',
        'order_column',
    ];
    protected $casts = [
        'children' => 'array',
        'preview' => 'array'
    ];
    protected $attributes = [
        'children' => '[]',
    ];
    public function getRouteKeyName()
    {
        return 'title';
    }
    public function scopeOrdered($query)
    {
        return $query->orderBy('order_column');
    }
    public function getChildrenAttribute($value)
    {
        $children = json_decode($value, true) ?? [];

        $getUrl = fn($v) => match (true) {
            is_string($v) => Attachment::find(optional(json_decode($v, true))[0]['id'] ?? optional(json_decode($v, true))[0] ?? null)?->url(),
            is_array($v)  => Attachment::find(
                (is_array($v[0] ?? null))
                    ? ($v[0]['id'] ?? null)
                    : ($v[0] ?? null)
            )?->url(),
            default => null
        };

        return collect($children)->map(function ($child) use ($getUrl) {
            $child['item_preview_url'] = $getUrl($child['item_preview'] ?? null);
            $child['item_video_url']   = $getUrl($child['item_video'] ?? null);
            return $child;
        });
    }
}
