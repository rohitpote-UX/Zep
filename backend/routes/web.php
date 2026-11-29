<?php

use App\Http\Controllers\Admin\CareerResumeController;
use Filament\Http\Middleware\Authenticate as FilamentAuthenticate;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return response()->json([
        'service' => 'ZEP Construction API & Admin',
        'api_base' => '/api/v1',
    ]);
});

Route::middleware(['web', FilamentAuthenticate::class])
    ->get('/admin/career-applications/{application}/resume', [CareerResumeController::class, 'download'])
    ->name('admin.career-applications.resume');
