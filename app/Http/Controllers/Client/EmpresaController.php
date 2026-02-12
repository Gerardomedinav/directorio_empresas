<?php

namespace App\Http\Controllers\Client;

use App\Http\Controllers\Controller;
use App\Models\Empresa;
use App\Models\Categoria;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class EmpresaController extends Controller
{
    /**
     * Dashboard del cliente con sus empresas y métricas.
     */
    public function index()
    {
        $userId = Auth::id();
        $misEmpresas = Empresa::where('user_id', $userId)
            ->with(['categoria'])
            ->orderBy('visitas', 'desc')
            ->get()
            ->map(function($emp) {
                $emp->fecha_alta = $emp->created_at->format('d/m/Y');
                return $emp;
            });

        return Inertia::render('Client/Empresas/Dashboard', [
            'empresas' => $misEmpresas,
            'stats' => [
                'totalEmpresas' => $misEmpresas->count(),
                'totalVisitas' => $misEmpresas->sum('visitas'),
                'visitasPorEmpresa' => $misEmpresas->map(fn($emp) => [
                    'name' => $emp->nombre,
                    'value' => $emp->visitas
                ]),
                'topEmpresas' => $misEmpresas->take(5)
            ]
        ]);
    }

    /**
     * Mostrar formulario de creación.
     */
    public function create()
    {
        return Inertia::render('Client/Empresas/Create', [
            'categorias' => Categoria::all()
        ]);
    }

    /**
     * Guardar nueva empresa.
     */
    public function store(Request $request)
    {
        $request->validate($this->getValidationRules());

        $data = $request->except(['imagen', 'sucursales']);
        $data['user_id'] = Auth::id();
        $data['publicado'] = 1;

        if ($request->hasFile('imagen')) {
            $path = $request->file('imagen')->store('empresas', 'public');
            $data['imagen'] = '/storage/' . $path;
            $data['logo'] = $data['imagen'];
        }

        $empresa = Empresa::create($data);

        if ($request->has('sucursales')) {
            foreach ($request->sucursales as $suc) {
                $empresa->sucursales()->create($suc);
            }
        }

        return redirect()->route('client.dashboard')->with('message', 'Empresa creada.');
    }

    /**
     * ESTE ES EL MÉTODO QUE TE FALTABA: Muestra el formulario de edición.
     */
    public function edit(Empresa $empresa)
    {
        // Seguridad: El usuario solo edita lo suyo
        if ($empresa->user_id !== Auth::id()) {
            abort(403, 'No tienes permiso para editar esta empresa.');
        }

        return Inertia::render('Client/Empresas/Edit', [
            'empresa' => $empresa->load('sucursales'),
            'categorias' => Categoria::all()
        ]);
    }

    /**
     * Actualizar los datos de la empresa.
     */
    public function update(Request $request, Empresa $empresa)
    {
        if ($empresa->user_id !== Auth::id()) { abort(403); }

        $request->validate($this->getValidationRules($empresa->id));

        $data = $request->except(['imagen', 'sucursales']);

        if ($request->hasFile('imagen')) {
            // Borrar imagen vieja si existe
            if ($empresa->imagen) {
                Storage::disk('public')->delete(str_replace('/storage/', '', $empresa->imagen));
            }
            $path = $request->file('imagen')->store('empresas', 'public');
            $data['imagen'] = '/storage/' . $path;
            $data['logo'] = $data['imagen'];
        }

        $empresa->update($data);

        // Actualizar sucursales (Borrar y re-crear es lo más simple)
        $empresa->sucursales()->delete();
        if ($request->has('sucursales')) {
            foreach ($request->sucursales as $suc) {
                $empresa->sucursales()->create($suc);
            }
        }

        return redirect()->route('client.dashboard')->with('message', 'Empresa actualizada.');
    }

    /**
     * Eliminar empresa.
     */
    public function destroy(Empresa $empresa)
    {
        if ($empresa->user_id !== Auth::id()) { abort(403); }
        
        if ($empresa->imagen) {
            Storage::disk('public')->delete(str_replace('/storage/', '', $empresa->imagen));
        }
        
        $empresa->delete();
        return back()->with('message', 'Empresa eliminada.');
    }

    /**
     * Reglas de validación centralizadas para no obviar ningún campo.
     */
    protected function getValidationRules($id = null)
    {
        return [
            'nombre' => 'required|string|max:50',
            'email' => 'required|email|max:50|unique:empresas,email,' . $id,
            'categoria_id' => 'required|exists:categorias,id',
            'descripcion' => 'nullable|string',
            'telefono' => 'nullable|string|max:20',
            'direccion' => 'nullable|string|max:100',
            'web' => 'nullable|url|max:100',
            'facebook' => 'nullable|url|max:100',
            'instagram' => 'nullable|url|max:100',
            'X' => 'nullable|url|max:100',
            'youtube' => 'nullable|url|max:100',
            'ticktock' => 'nullable|url|max:100',
            'imagen' => 'nullable|image|mimes:jpg,jpeg,png|max:3072',
            'sucursales' => 'array',
            'sucursales.*.direccion' => 'required|string|max:100',
        ];
    }
}