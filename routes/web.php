<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;
use App\Http\Controllers\ProjectController;
use App\Http\Controllers\RkapController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\LokasiController;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
    Route::get('/projects', [ProjectController::class, 'index'])->name('projects.index');
    Route::get('/rkaps', [RkapController::class, 'index'])->name('rkaps.index');
    Route::put('/rkaps/update-period', [RkapController::class, 'updateByPeriod'])->name('rkaps.update-period');

    
    Route::get('/dashboard/revenue', [DashboardController::class, 'revenue'])->name('dashboard.revenue');
    Route::get('/dashboard/unbilled', [DashboardController::class, 'unbilled'])->name('dashboard.unbilled');
    Route::get('/dashboard/summary', [DashboardController::class, 'summary'])->name('dashboard.summary');
    Route::get('dashboard/peta', [DashboardController::class, 'peta'])->name('dashboard.peta');

    Route::resource('lokasi', LokasiController::class)->except(['create', 'show', 'edit']);
    

});

require __DIR__.'/settings.php';

