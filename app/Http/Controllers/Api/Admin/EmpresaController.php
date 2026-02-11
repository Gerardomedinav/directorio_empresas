<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Empresa;
use App\Models\Categoria;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class EmpresaController extends Controller
{
    /**
     * Listado global con Paginación + Métricas de Análisis
     */
    public function index()
    {
        // 1. Listado de empresas PAGINADO (20 por página)
        // Usamos through() para formatear la fecha sin romper la estructura del paginador
        $empresas = Empresa::with(['user', 'categoria'])
            ->orderBy('id', 'desc')
            ->paginate(20)
            ->through(function($emp) {
                $emp->fecha_alta = $emp->created_at->format('d/m/Y');
                return $emp;
            });

        // 2. MÉTRICAS PARA GRÁFICOS (Se calculan sobre el TOTAL, no solo la página actual)
        
        // Cantidad de empresas por categoría (Para gráfico de Torta/Pie)
        $empresasPorCategoria = Categoria::withCount('empresas')
            ->orderBy('empresas_count', 'desc')
            ->get()
            ->map(fn($cat) => [
                'name' => $cat->nombre,
                'value' => $cat->empresas_count
            ]);

        // Categorías más visitadas (Suma de visitas de todas las empresas por rubro)
        $catMasVisitadas = Categoria::select('categorias.nombre', DB::raw('SUM(empresas.visitas) as total_visitas'))
            ->join('empresas', 'categorias.id', '=', 'empresas.categoria_id')
            ->groupBy('categorias.id', 'categorias.nombre')
            ->orderBy('total_visitas', 'desc')
            ->take(5)
            ->get();

        // Top 10 empresas más visitadas
        $topEmpresas = Empresa::orderBy('visitas', 'desc')
            ->take(10)
            ->get(['nombre', 'visitas']);

        return Inertia::render('Admin/Empresas/Index', [
            'empresas' => $empresas, // Objeto paginado
            'stats' => [
                'empresasPorCategoria' => $empresasPorCategoria,
                'catMasVisitadas' => $catMasVisitadas,
                'topEmpresas' => $topEmpresas,
                'totalEmpresas' => Empresa::count(),
            ]
        ]);
    }

    /**
     * Muestra el formulario de edición.
     */
    public function edit(Empresa $empresa)
    {
        return Inertia::render('Admin/Empresas/Edit', [
            'empresa' => $empresa->load(['categoria', 'sucursales']),
            'categorias' => Categoria::all(),
        ]);
    }

    /**
     * Procesa la actualización de los datos.
     */
    public function update(Request $request, Empresa $empresa)
    {
        $request->validate([
            'nombre' => 'required|string|max:255',
            'email' => 'nullable|email',
            'categoria_id' => 'required|exists:categorias,id',
            'direccion' => 'required|string',
            'publicado' => 'boolean',
            'orden' => 'integer',
            'sucursales' => 'array',
            'sucursales.*.direccion' => 'required|string',
        ]);

        $empresa->update($request->only([
            'nombre', 'email', 'descripcion', 'telefono', 'direccion', 
            'web', 'facebook', 'instagram', 'X', 'youtube', 'ticktock',
            'logo', 'imagen', 'publicado', 'orden', 'visitas', 'categoria_id'
        ]));

        // Sincronización de sucursales
        $empresa->sucursales()->delete();
        foreach ($request->sucursales as $sucursal) {
            $empresa->sucursales()->create([
                'nombre'    => $sucursal['nombre'] ?? null,
                'direccion' => $sucursal['direccion'],
                'telefono'  => $sucursal['telefono'] ?? null,
            ]);
        }

        return redirect()->route('admin.empresas.index')->with('message', 'Empresa actualizada correctamente.');
    }

    /**
     * Activar / Desactivar Empresa.
     */
    public function toggleStatus(Empresa $empresa)
    {
        $empresa->update(['publicado' => !$empresa->publicado]);
        return back()->with('message', 'Estado de publicación actualizado.');
    }

    /**
     * Eliminar Empresa.
     */
    public function destroy(Empresa $empresa)
    {
        $empresa->delete();
        return back()->with('message', 'Empresa eliminada permanentemente.');
    }
}