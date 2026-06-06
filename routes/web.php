<?php

use App\Http\Controllers\BugAnalysisController;
use Illuminate\Support\Facades\Route;

Route::get('/', [BugAnalysisController::class, 'dashboard'])->name('dashboard');
Route::get('/analyses/new', [BugAnalysisController::class, 'create'])->name('analyses.create');
Route::post('/analyses', [BugAnalysisController::class, 'store'])->name('analyses.store');
Route::get('/analyses', [BugAnalysisController::class, 'index'])->name('analyses.index');
Route::get('/analyses/{analysis}', [BugAnalysisController::class, 'show'])->name('analyses.show');
Route::get('/templates', [BugAnalysisController::class, 'templates'])->name('templates');
Route::get('/settings', [BugAnalysisController::class, 'settings'])->name('settings');
