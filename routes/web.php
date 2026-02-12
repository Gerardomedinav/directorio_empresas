<?php

use App\Http\Controllers\EmpresaController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\Api\Admin\EmpresaController as AdminEmpresaController;
use App\Http\Controllers\Client\EmpresaController as ClientEmpresaController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Rutas Públicas
|--------------------------------------------------------------------------
*/
Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/empresas/{empresa}', [EmpresaController::class, 'show'])->name('empresas.show');
Route::get('/categorias/{categoria}', [EmpresaController::class, 'porCategoria'])->name('categorias.index');

/*
|--------------------------------------------------------------------------
| Rutas Protegidas (Auth)
|--------------------------------------------------------------------------
*/
Route::middleware(['auth', 'verified'])->group(function () {

    // Redireccionador Inteligente Post-Login
    Route::get('/dashboard', function () {
        /** @var \App\Models\User $user */
        $user = Auth::user();

        if ($user && $user->hasRole('admin')) {
            return redirect()->route('admin.empresas.index');
        }

        return redirect()->route('client.dashboard');
    })->name('dashboard');

    /*
    |--- PANEL DEL CLIENTE (USUARIO) ---
    */
    Route::prefix('panel')->name('client.')->group(function () {
        Route::get('/', [ClientEmpresaController::class, 'index'])->name('dashboard');
        
        Route::get('/mis-empresas/crear', [ClientEmpresaController::class, 'create'])->name('empresas.create');
        Route::post('/mis-empresas', [ClientEmpresaController::class, 'store'])->name('empresas.store');
        Route::get('/mis-empresas/{empresa}/editar', [ClientEmpresaController::class, 'edit'])->name('empresas.edit');
        Route::put('/mis-empresas/{empresa}', [ClientEmpresaController::class, 'update'])->name('empresas.update');
        Route::delete('/mis-empresas/{empresa}', [ClientEmpresaController::class, 'destroy'])->name('empresas.destroy');
    });

    /*
    |--- PANEL ADMINISTRATIVO (ADMIN) ---
    */
    Route::prefix('admin')->name('admin.')->group(function () {
        Route::get('/empresas', [AdminEmpresaController::class, 'index'])->name('empresas.index');
        Route::get('/empresas/{empresa}/edit', [AdminEmpresaController::class, 'edit'])->name('empresas.edit');
        Route::put('/empresas/{empresa}', [AdminEmpresaController::class, 'update'])->name('empresas.update');
        Route::patch('/empresas/{empresa}/toggle', [AdminEmpresaController::class, 'toggleStatus'])->name('empresas.toggle');
        Route::delete('/empresas/{empresa}', [AdminEmpresaController::class, 'destroy'])->name('empresas.destroy');
    });

    /*
    |--- PERFIL ---
    */
    Route::controller(ProfileController::class)->group(function () {
        Route::get('/profile', 'edit')->name('profile.edit');
        Route::patch('/profile', 'update')->name('profile.update');
        Route::delete('/profile', 'destroy')->name('profile.destroy');
    });
});

require __DIR__.'/auth.php';