import React, { useState, useMemo } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { 
    PieChart, Pie, Cell, ResponsiveContainer, Tooltip, 
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend 
} from 'recharts';

export default function Index({ auth, empresas, stats }) {
    const [activeTab, setActiveTab] = useState('gestion');
    const [searchTerm, setSearchTerm] = useState('');
    const { patch, delete: destroy } = useForm();
    
    const COLORS = ['#2563eb', '#7c3aed', '#db2777', '#ea580c', '#16a34a', '#06b6d4', '#f59e0b'];

    const handleToggle = (id) => patch(route('admin.empresas.toggle', id));
    
    const handleDelete = (id) => {
        if (confirm('¿Eliminar esta empresa permanentemente?')) {
            destroy(route('admin.empresas.destroy', id));
        }
    };

    const listaEmpresas = useMemo(() => {
        const base = empresas.data || empresas;
        if (!searchTerm) return base;
        
        return base.filter(emp => 
            emp.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
            emp.user?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            emp.categoria?.nombre?.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [searchTerm, empresas]);

    const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
        const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
        const x = cx + radius * Math.cos(-midAngle * RADIAN);
        const y = cy + radius * Math.sin(-midAngle * RADIAN);
        return (
            <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" className="text-[10px] font-black">
                {`${(percent * 100).toFixed(0)}%`}
            </text>
        );
    };
    const RADIAN = Math.PI / 180;

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 w-full">
                    <h2 className="font-black text-xl text-gray-800 uppercase tracking-tighter">
                        {activeTab === 'gestion' ? '🚀 Gestión' : '📊 Análisis'}
                    </h2>
                    <div className="flex bg-gray-200 p-1.5 rounded-2xl shadow-inner border border-gray-300">
                        <button 
                            title="Ver lista y administrar empresas"
                            onClick={() => setActiveTab('gestion')} 
                            className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase transition-all ${activeTab === 'gestion' ? 'bg-white shadow-md text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            Gestión
                        </button>
                        <button 
                            title="Ver estadísticas y métricas de rendimiento"
                            onClick={() => setActiveTab('analisis')} 
                            className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase transition-all ${activeTab === 'analisis' ? 'bg-white shadow-md text-purple-600' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            Análisis
                        </button>
                    </div>
                </div>
            }
        >
            <Head title="Administración - Dirempresa" />

            <div className="py-12 bg-gray-100 min-h-screen">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">

                    {activeTab === 'gestion' && (
                        <div className="space-y-6 animate-in fade-in zoom-in-95 duration-300">
                            
                            <div className="relative max-w-md mx-auto md:mx-0">
                                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-gray-400">🔍</div>
                                <input 
                                    type="text"
                                    placeholder="Buscar por nombre, dueño o rubro..."
                                    className="w-full pl-12 pr-4 py-3 bg-white border-none rounded-2xl shadow-sm focus:ring-4 focus:ring-blue-500/10 transition-all font-medium text-sm text-gray-600"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    title="Escribe para filtrar los resultados de la página actual"
                                />
                            </div>

                            <div className="bg-white shadow-2xl rounded-[3rem] overflow-hidden border border-gray-200 p-8">
                                <table className="w-full text-left border-separate border-spacing-y-3">
                                    <thead>
                                        <tr className="text-gray-400 text-[10px] uppercase tracking-[0.2em] font-black">
                                            <th className="px-6 py-3">Empresa</th>
                                            <th className="px-6 py-3">Categoría / Alta</th>
                                            <th className="px-6 py-3 text-center">Estado</th>
                                            <th className="px-6 py-3 text-right">Acciones</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {listaEmpresas.length > 0 ? (
                                            listaEmpresas.map((emp) => (
                                                <tr key={emp.id} className="bg-white hover:bg-blue-50/50 transition-all group shadow-sm">
                                                    <td className="px-6 py-4 rounded-l-[2rem] border-y border-l border-gray-100">
                                                        <div className="flex items-center gap-4">
                                                            <img src={emp.logo || emp.imagen || '/storage/default.jpg'} className="size-12 rounded-2xl object-cover shadow-sm border border-gray-200" alt="" />
                                                            <div>
                                                                <p className="font-black text-gray-900 leading-tight">{emp.nombre}</p>
                                                                <p className="text-[10px] text-blue-600 font-bold uppercase tracking-widest mt-1" title={`Dueño: ${emp.user?.name}`}>👤 {emp.user?.name}</p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4 border-y border-gray-100">
                                                        <p className="text-xs font-bold text-gray-600 uppercase">{emp.categoria?.nombre}</p>
                                                        <p className="text-[10px] text-gray-400 font-mono mt-1" title="Fecha de registro en el sistema">📅 {emp.fecha_alta}</p>
                                                    </td>
                                                    <td className="px-6 py-4 border-y border-gray-100 text-center">
                                                        <button 
                                                            onClick={() => handleToggle(emp.id)} 
                                                            title={emp.publicado ? "Click para Pausar la empresa" : "Click para Activar la empresa"}
                                                            className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase transition-all shadow-sm ${emp.publicado ? 'bg-green-100 text-green-600 hover:bg-green-600 hover:text-white' : 'bg-red-100 text-red-600 hover:bg-red-600 hover:text-white'}`}
                                                        >
                                                            {emp.publicado ? 'Activo' : 'Pausado'}
                                                        </button>
                                                    </td>
                                                    <td className="px-6 py-4 rounded-r-[2rem] border-y border-r border-gray-100 text-right space-x-2">
                                                        <Link href={route('empresas.show', emp.id)} title="Ver como cliente (Vista pública)" className="p-2 text-gray-300 hover:text-blue-600 transition inline-block">👁️</Link>
                                                        <Link href={route('admin.empresas.edit', emp.id)} title="Editar información completa y sucursales" className="p-2 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-all inline-block shadow-sm">📝</Link>
                                                        <button onClick={() => handleDelete(emp.id)} title="Eliminar definitivamente" className="p-2 text-gray-200 hover:text-red-600 transition">🗑️</button>
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr><td colSpan="4" className="text-center py-20 text-gray-400 font-bold uppercase tracking-tighter">Sin resultados para "{searchTerm}"</td></tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>

                            {!searchTerm && empresas.links && empresas.links.length > 3 && (
                                <div className="flex justify-center flex-wrap gap-2 mt-8">
                                    {/* Tooltip agregado a los botones de paginación */}
                                    {empresas.links.map((link, i) => (
                                        <Link 
                                            key={i} 
                                            href={link.url} 
                                            title={link.active ? "Página actual" : `Ir a página ${link.label}`}
                                            className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase transition-all ${link.active ? 'bg-blue-600 text-white shadow-lg' : 'bg-white text-gray-500 border border-gray-200 hover:bg-gray-50'}`} 
                                            dangerouslySetInnerHTML={{ __html: link.label }} 
                                        />
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'analisis' && stats && (
                        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-5 duration-500">
                             <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                                <div className="bg-white p-6 rounded-[2.5rem] shadow-xl border-t-4 border-blue-500" title="Cantidad total de empresas en la base de datos">
                                    <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest mb-1">Total Empresas</p>
                                    <h3 className="text-4xl font-black text-gray-900">{stats.totalEmpresas}</h3>
                                </div>
                                <div className="bg-white p-6 rounded-[2.5rem] shadow-xl border-t-4 border-purple-500" title="Categoría con mayor número de registros">
                                    <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest mb-1">Rubro Principal</p>
                                    <h3 className="text-xl font-black text-gray-900 truncate">{stats.empresasPorCategoria[0]?.name}</h3>
                                </div>
                                <div className="bg-white p-6 rounded-[2.5rem] shadow-xl border-t-4 border-orange-500" title="Máximo de visitas alcanzado por una sola empresa">
                                    <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest mb-1">Visitas del Líder</p>
                                    <h3 className="text-4xl font-black text-gray-900">{stats.topEmpresas[0]?.visitas || 0}</h3>
                                </div>
                                <div className="bg-white p-6 rounded-[2.5rem] shadow-xl border-t-4 border-green-500" title="Total de rubros activos creados">
                                    <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest mb-1">Categorías</p>
                                    <h3 className="text-4xl font-black text-gray-900">{stats.empresasPorCategoria.length}</h3>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                <div className="bg-white p-8 rounded-[3rem] shadow-2xl border border-gray-100 h-[550px] flex flex-col" title="Gráfico interactivo de distribución por rubro">
                                    <div className="text-center mb-6">
                                        <h4 className="text-xs font-black uppercase text-gray-400 tracking-widest">Distribución de Mercado (%)</h4>
                                    </div>
                                    <div className="flex-1">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <PieChart>
                                                <Pie data={stats.empresasPorCategoria} labelLine={false} label={renderCustomizedLabel} outerRadius={160} dataKey="value" strokeWidth={5}>
                                                    {stats.empresasPorCategoria.map((entry, index) => (
                                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                                    ))}
                                                </Pie>
                                                <Tooltip />
                                                <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px', fontSize: '10px', fontWeight: 'bold' }} />
                                            </PieChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>

                                <div className="bg-white p-8 rounded-[3rem] shadow-2xl border border-gray-100 h-[550px] flex flex-col" title="Ranking de las 10 empresas con más visitas">
                                    <div className="text-center mb-6">
                                        <h4 className="text-xs font-black uppercase text-gray-400 tracking-widest">Top 10 Populares</h4>
                                    </div>
                                    <div className="flex-1">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <BarChart data={stats.topEmpresas} layout="vertical" margin={{ left: 20, right: 40 }}>
                                                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                                                <XAxis type="number" hide />
                                                <YAxis dataKey="nombre" type="category" width={120} tick={{ fontSize: 9, fontWeight: 900, fill: '#64748b' }} />
                                                <Tooltip cursor={{ fill: '#f8fafc' }} />
                                                <Bar dataKey="visitas" fill="#2563eb" radius={[0, 20, 20, 0]} barSize={25} label={{ position: 'right', fontSize: 10, fontWeight: 'bold', fill: '#1e40af' }} />
                                            </BarChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}