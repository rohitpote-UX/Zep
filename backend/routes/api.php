<?php

use App\Http\Controllers\Api\V1\BlogController;
use App\Http\Controllers\Api\V1\CareerController;
use App\Http\Controllers\Api\V1\CompanyController;
use App\Http\Controllers\Api\V1\ContentController;
use App\Http\Controllers\Api\V1\EnquiryController;
use App\Http\Controllers\Api\V1\ProjectController;
use App\Http\Controllers\Api\V1\ServiceController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')
    ->name('api.v1.')
    ->middleware('throttle:api-public')
    ->group(function () {
        Route::get('/health', fn () => response()->json(['status' => 'ok', 'version' => 'v1']));

        // Company & SEO
        Route::get('/company', [CompanyController::class, 'show'])->name('company.show');
        Route::get('/seo', [CompanyController::class, 'seo'])->name('seo.index');

        // Projects
        Route::get('/projects', [ProjectController::class, 'index'])->name('projects.index');
        Route::get('/projects/featured', [ProjectController::class, 'featured'])->name('projects.featured');
        Route::get('/projects/categories', [ProjectController::class, 'categories'])->name('projects.categories');
        Route::get('/projects/{slug}', [ProjectController::class, 'show'])->name('projects.show');

        // Services
        Route::get('/services', [ServiceController::class, 'index'])->name('services.index');
        Route::get('/services/{slug}', [ServiceController::class, 'show'])->name('services.show');

        // Content collections
        Route::get('/team', [ContentController::class, 'team'])->name('team.index');
        Route::get('/testimonials', [ContentController::class, 'testimonials'])->name('testimonials.index');
        Route::get('/achievements', [ContentController::class, 'achievements'])->name('achievements.index');
        Route::get('/gallery', [ContentController::class, 'gallery'])->name('gallery.index');

        // Blog
        Route::get('/blog', [BlogController::class, 'index'])->name('blog.index');
        Route::get('/blog/categories', [BlogController::class, 'categories'])->name('blog.categories');
        Route::get('/blog/{slug}', [BlogController::class, 'show'])->name('blog.show');

        // Enquiries (strict anti-spam rate limit)
        Route::post('/enquiries', [EnquiryController::class, 'store'])
            ->middleware('throttle:enquiries')
            ->name('enquiries.store');

        // Careers
        Route::get('/careers', [CareerController::class, 'index'])->name('careers.index');
        Route::post('/careers/applications', [CareerController::class, 'storeApplication'])
            ->middleware('throttle:applications')
            ->name('careers.applications.store');
    });
