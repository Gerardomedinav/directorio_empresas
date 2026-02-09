<?php

namespace App\Http\Controllers;

use App\Models\Categoria;
use App\Models\Empresa;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Session;

class EmpresaController extends Controller
{
    /**
     * Retorna la lista de empresas (Usado por tu API en Welcome.jsx)
     */
    public function index()
    {
        // Incluimos sucursales también en el listado general por si las necesitas
        $empresas = Empresa::where('publicado', 1)
            ->with(['categoria', 'sucursales'])
            ->get();
            
        return response()->json(['data' => $empresas]);
    }

    /**
     * Muestra la vista de detalle de una empresa específica
     */
    public function show(Empresa $empresa)
    {
        // --- LÓGICA DE VISITAS CON VALIDACIÓN DE SESIÓN ---
        $viewedKey = 'viewed_empresa_' . $empresa->id;

        if (!Session::has($viewedKey)) {
            $empresa->increment('visitas');
            Session::put($viewedKey, true);
        }

        // INTEGRACIÓN DE SUCURSALES:
        // Cargamos la categoría y la relación 'sucursales' definida en el Modelo
        $empresa->load(['categoria', 'sucursales']);

        return Inertia::render('Empresas/Show', [
            'empresa' => $empresa,
            'relacionadas' => Empresa::where('categoria_id', $empresa->categoria_id)
                                ->where('id', '!=', $empresa->id)
                                ->where('publicado', 1)
                                ->take(3)
                                ->get(),
            'categorias' => Categoria::all(), 
            'todas_las_empresas' => Empresa::where('publicado', 1)->get(['id', 'nombre', 'imagen']) 
        ]);
    }

    public function porCategoria(Categoria $categoria)
    {
        $empresas = Empresa::where('categoria_id', $categoria->id)
            ->where('publicado', 1)
            ->with(['categoria', 'sucursales']) // También cargamos sucursales aquí
            ->paginate(9); 

        return Inertia::render('Categorias/Index', [
            'categoria' => $categoria,
            'empresas' => $empresas,
            'categorias' => Categoria::all(),
        ]);
    }
}