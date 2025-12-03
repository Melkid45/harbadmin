<?php

namespace App\Models;

use App\Models\Concerns\HasSeoData;
use Illuminate\Database\Eloquent\Model;
use Orchid\Screen\AsSource;
use Orchid\Attachment\Attachable;
use Orchid\Attachment\Models\Attachment;
use App\Traits\HasAttachments;
use App\Models\WorkBlock;
use App\Models\WorkCategory;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Work extends Model
{
    use AsSource, Attachable, HasAttachments, HasSeoData;

    /** 
     * @var array
     * 
     */

    protected $fillable = [
        'title',
        'description',
        'preview',
        'video_file',
        'main_category',
        'sub_category',
        'industry',
        'celebrity',
        'project_link',
        'visible_home',
        'order_column',
        'project_link_type',
        'vimeo_frame',
        'team_choose'
    ];
    protected $casts = [
        'preview' => 'array',
        'main_category' => 'array',
        'sub_category' => 'array',
        'blocks' => 'array',
        'visible_home' => 'boolean',
        'team_choose' => 'array',
    ];
    public function blocks(): HasMany
    {
        return $this->hasMany(WorkBlock::class)->orderBy('order');
    }

    /**
     * Get the blocks with fallback to empty collection.
     */
    public function getBlocksAttribute()
    {
        if (!array_key_exists('blocks', $this->relations)) {
            $this->load('blocks');
        }

        return $this->getRelation('blocks') ?? collect();
    }


    public function getRouteKeyName()
    {
        return 'title';
    }
    public function scopeVisibleHome($query)
    {
        return $query->where('visible_home', true);
    }
    /**
     * Scope for ordered query
     */
    public function scopeOrdered($query)
    {
        return $query->orderBy('order_column');
    }
    public function getSeoWithDefaultsAttribute()
    {
        if ($this->seo) {
            return $this->seo;
        }

        return new SeoData([
            'page_type' => self::class,
            'page_id' => $this->id,
            'meta_title' => $this->title ?? '',
            'meta_description' => $this->description ?? '',
            'og_description' => $this->description ?? '',
            'twitter_description' => $this->description ?? '',
            'og_image' => !empty($this->preview) ? (is_array($this->preview) ? $this->preview[0] : $this->preview) : null,
        ]);
    }
    public function getValidSubcategories()
    {
        $validSubcategories = [];

        foreach ($this->main_category as $mainCatName) {
            $category = \App\Models\WorkCategory::where('name', $mainCatName)->first();

            if ($category && $category->subcategories) {
                foreach ($this->sub_category as $subCatName) {
                    if (in_array($subCatName, $category->subcategories)) {
                        $validSubcategories[] = [
                            'main' => $mainCatName,
                            'sub' => $subCatName,
                            'url' => route('works', [
                                'main_category' => $mainCatName,
                                'sub_category' => $subCatName
                            ]),
                            'name' => $subCatName
                        ];
                    }
                }
            }
        }

        return $validSubcategories;
    }
    // В модели Work
}
