<?php

namespace App\Providers;

use App\Models\Contact;
use App\Models\Hero;
use App\Models\Services;
use App\Models\WorkCategory;
use Illuminate\Support\Facades\View;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        \Illuminate\Support\Str::macro('toSlug', function ($text) {
            return str_replace(' ', '-', mb_strtolower($text));
        });
        View::composer('*', function ($view) {
            $view->with([
                'contact' => Contact::first(),
                'categories' => WorkCategory::all(),
            ]);
        });
    }
}
