<?php

use App\Http\Controllers\FeedbackController;
use App\Http\Controllers\PageController;
use App\Http\Controllers\WorkController;
use App\Orchid\Screens\ContactEditScreen;
use App\Orchid\Screens\MainPageScreen;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('app.home');
});

Route::get('/', [PageController::class, 'home'])->name('home');
Route::get('/about', [PageController::class, 'about'])->name('about');
Route::get('/contact', [PageController::class, 'contact'])->name('contact');
Route::get('/works', [PageController::class, 'works'])->name('works');
Route::get('/services', [PageController::class, 'services'])->name('services');
Route::get('/eu-projects', [PageController::class, 'eu'])->name('eu');
Route::get('/works/{work}', [PageController::class, 'workShow'])->name('works.show');
Route::get('/services/{services}', [PageController::class, 'servicesShow'])->name('services.show');

Route::post('/feedback/send', [FeedbackController::class, 'send'])->name('feedback.send');
Route::get('/feedback/set-time', [FeedbackController::class, 'setFormTime'])->name('feedback.set-time');