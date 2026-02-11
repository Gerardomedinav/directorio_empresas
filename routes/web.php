<?php

use App\Http\Controllers\EmpresaController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\Api\Admin\EmpresaController as AdminEmpresaController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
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

// Detalle de empresa y filtrado por categoría
Route::get('/empresas/{empresa}', [EmpresaController::class, 'show'])->name('empresas.show');
Route::get('/categorias/{categoria}', [EmpresaController::class, 'porCategoria'])->name('categorias.index');

/*
|--------------------------------------------------------------------------
| Rutas Protegidas (Auth)
|--------------------------------------------------------------------------
*/

Route::middleware(['auth', 'verified'])->group(function () {

    // DASHBOARD ÚNICO CON LÓGICA DE ROLES
    Route::get('/dashboard', function () {
        $user = auth()->user();

        // Redirección automática si es Admin
        if ($user->hasRole('admin')) {
            return redirect()->route('admin.empresas.index');
        }

        // Vista para Clientes
        return Inertia::render('Dashboard', [
            'misEmpresas' => \App\Models\Empresa::where('user_id', $user->id)
                ->with('sucursales')
                ->get()
        ]);
    })->name('dashboard');

    // PANEL ADMINISTRATIVO GLOBAL
    Route::prefix('admin')->name('admin.')->group(function () {
        Route::get('/empresas', [AdminEmpresaController::class, 'index'])->name('empresas.index');
        Route::patch('/empresas/{empresa}/toggle', [AdminEmpresaController::class, 'toggleStatus'])->name('empresas.toggle');
        Route::delete('/empresas/{empresa}', [AdminEmpresaController::class, 'destroy'])->name('empresas.destroy');
        
        // Agregamos las rutas de edición que prepararemos luego
        Route::get('/empresas/{empresa}/edit', [AdminEmpresaController::class, 'edit'])->name('empresas.edit');
        Route::put('/empresas/{empresa}', [AdminEmpresaController::class, 'update'])->name('empresas.update');
    });

    // PERFIL DE USUARIO
    Route::controller(ProfileController::class)->group(function () {
        Route::get('/profile', 'edit')->name('profile.edit');
        Route::patch('/profile', 'update')->name('profile.update');
        Route::delete('/profile', 'destroy')->name('profile.destroy');
    });
});

require __DIR__.'/auth.php';