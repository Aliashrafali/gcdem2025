<?php

use Inertia\Inertia;
use App\Models\Settings;
use App\Models\Testimony;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AppController;
use App\Http\Controllers\TagController;
use App\Http\Controllers\BlogController;
use App\Http\Controllers\LeadController;
use App\Http\Controllers\PageController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\CourseController;
use App\Http\Controllers\ContactController;
use App\Http\Controllers\GalleryController;
use App\Http\Controllers\MigrateController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\StudentController;
use App\Http\Controllers\TrackerController;
use App\Http\Controllers\WelcomeController;
use App\Http\Controllers\SettingsController;
use App\Http\Controllers\TestimonyController;
use App\Http\Controllers\SubscriberController;
use App\Http\Controllers\UniversityController;

Route::get('/migrate', [MigrateController::class, 'index'])->name('migrate.index');
Route::get('/migrate/refresh', [MigrateController::class, 'refresh'])->name('migrate.refresh');
Route::get('/migrate/clear', [MigrateController::class, 'clear'])->name('migrate.clear');


Route::get('/', [WelcomeController::class, 'index'])->name('webiste.index');

// Route::get('/unsubscribe', [WelcomeController::class, 'unsubscribe'])->name('unsubscribe');

Route::get('/topics', [WelcomeController::class, 'aboutus'])->name('topics');
Route::get('/distinguished-young-scientist', [WelcomeController::class, 'services'])->name('distinguished-young-scientist');
Route::get('/empowering-women', [WelcomeController::class, 'conferences'])->name('empowering-women');
Route::get('/industry_excellence', [WelcomeController::class, 'industryexcellence'])->name('industry_excellence');
Route::get('/early_carrir_invited', [WelcomeController::class, 'earlyCarririnvited'])->name('early_carrir_invited');

Route::get('/sponsorship', [WelcomeController::class, 'courses'])->name('sponsorship');
Route::get('/abstract-submission', [WelcomeController::class, 'accDetail'])->name('abstract-submission');
Route::get('/venue', [WelcomeController::class, 'contactUs'])->name('venue');
Route::get('/unsubscribe', [WelcomeController::class, 'unsubscribe'])->name('unsubscribe');
Route::get('/publication', [WelcomeController::class, 'publication'])->name('publication');
Route::get('/speaker', [WelcomeController::class, 'speaker'])->name('speaker');
Route::get('/plenaryspeaker', [WelcomeController::class, 'plenaryspeaker'])->name('plenaryspeaker');
Route::get('/registration', [WelcomeController::class, 'registration'])->name('registration');
Route::get('/MicrobialDecarbonization', [WelcomeController::class, 'Microbial'])->name('MicrobialDecarbonization');


Route::get('/organizingCommittee', [WelcomeController::class, 'organizingCommittee'])->name('organizingCommittee');

Route::get('/payment', [WelcomeController::class, 'payment'])->name('payment');


Route::get('/api/pages', [WelcomeController::class, 'getPages'])->name('api.pages');
Route::get('/api/tags', [TagController::class, 'list'])->name('tag.list');
Route::post('/api/subscribe', [SubscriberController::class, 'store'])->name('subscribe.store');
Route::post('/api/contact', [ContactController::class, 'contact'])->name('contact.store');
Route::get('/api/testimony', [TestimonyController::class, 'getTestimony'])->name('testimony.get');
Route::get('/api/settings', [SettingsController::class, 'getSettings'])->name('settings.get');
Route::get('/api/gallery_view', [GalleryController::class, 'gallery_view'])->name('gallery.gallery_view');

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::get('/page/{slug}', [PageController::class, 'view'])->name('page.view');
Route::get('/blog', [BlogController::class, 'index'])->name('blog.index');
Route::get('/blog/list', [BlogController::class, 'list'])->name('blog.list');
// Route::get('/study-abroad-in-united-kingdom', [BlogController::class, 'study-abroad-in-united-kingdom'])->name('./study-abroad-in-united-kingdom');
Route::get('/blog/{slug}', [BlogController::class, 'view'])->name('blog.view');


Route::group(['prefix' => 'admin', 'middleware' => 'auth'], function () {
    Route::get('/', [AppController::class, 'index'])->name('app.index');
    Route::get('/app', [AppController::class, 'index'])->name('app.index');
    // Route::get('/page', [PageController::class, 'index'])->name('page');
    Route::resources([
        'page' => PageController::class,
        'blog' => BlogController::class,
        'student' => StudentController::class,
        'university' => UniversityController::class,
        'course' => CourseController::class,
        'user' => UserController::class,
        'lead' => LeadController::class,
        'tracker' => TrackerController::class,
        'subscriber' => SubscriberController::class,
        'contact' => ContactController::class,
        'settings' => SettingsController::class,
        'testimony' => TestimonyController::class,
        'gallery' => GalleryController::class,
    ]);

    Route::post('/gallery/{id}/update', [GalleryController::class, 'update'])->name('gallery.update');
    Route::post('/testimony/update/{id}', [TestimonyController::class, 'store_custom'])->name('testimony.update');

    Route::post('/gallery/bulk-delete', [GalleryController::class, 'bulk_delete'])->name('gallery.bulk_delete');
    Route::post('/student/{student}/emergency', [StudentController::class, 'emergency'])->name('student.emergency');

    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
