<?php

namespace App\Traits;

use Orchid\Attachment\Models\Attachment;

trait HasAttachments
{
    /**
     * Получить URL медиа по полю
     */
    public function getMediaUrl($field): ?string
    {
        if (!$this->$field) return null;

        if (is_array($this->$field) && !empty($this->$field)) {
            $attachment = Attachment::find($this->$field[0]);
            return $attachment ? url($attachment->url) : null;
        }

        // Если это одиночный ID (старый формат)
        $attachment = Attachment::find($this->$field);
        return $attachment ? url($attachment->url) : null;
    }
    public function scopeWithMedia($query, array $fields)
    {
        return $query->get()->map(function ($item) use ($fields) {
            return $item->withMedia($fields);
        });
    }
    /**
     * Получить объект attachment по полю
     */
    public function getMedia($field): ?Attachment
    {
        if (!$this->$field) return null;
        return Attachment::find($this->$field);
    }

    /**
     * Получить все медиа для нескольких полей
     */
    public function withMedia(array $fields)
    {
        foreach ($fields as $field) {
            $this->{$field . '_url'} = $this->getMediaUrl($field);
            $this->{$field . '_attachment'} = $this->getMedia($field);
        }
        return $this;
    }
}
