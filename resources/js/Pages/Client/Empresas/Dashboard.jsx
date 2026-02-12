import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import Swal from 'sweetalert2';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

export default function Dashboard({ auth, empresas, stats }) {
    const [activeTab, setActiveTab] = useState('mis-negocios');
    const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

    // --- FUNCIÓN DE ELIMINACIÓN CON VALIDACIÓN POR NOMBRE Y PELIGRO ---
    const handleDelete = (empresa) => {
        Swal.fire({
            title: `<span class="font-black uppercase text-red-600">¿Confirmar eliminación?</span>`,
            html: `
                <div class="text-sm text-gray-600 mb-4">
                    Estás por eliminar permanentemente <b>"${empresa.nombre}"</b>.<br>
                    Para confirmar, escribí el nombre exacto abajo:
                </div>
            `,
            input: 'text',
            inputPlaceholder: empresa.nombre,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#ef4444',
            cancelButtonColor: '#6b7280',
            confirmButtonText: 'ELIMINAR DEFINITIVAMENTE',
            cancelButtonText: 'CANCELAR',
            reverseButtons: true,
            borderRadius: '2rem',
            customClass: {
                popup: 'rounded-[2.5rem] p-8',
                input: 'rounded-xl border-gray-200 font-bold text-center mx-6 focus:ring-red-500',
                confirmButton: 'rounded-2xl px-6 py-3 font-black text-[10px] uppercase tracking-widest',
                cancelButton: 'rounded-2xl px-6 py-3 font-black text-[10px] uppercase tracking-widest'
            },
            preConfirm: (inputValue) => {
                if (inputValue !== empresa.nombre) {
                    Swal.showValidationMessage(`El nombre no coincide con "${empresa.nombre}"`);
                    return false;
                }
                return true;
            }
        }).then((result) => {
            if (result.isConfirmed) {
                router.delete(route('client.empresas.destroy', empresa.id), {
                    onSuccess: () => {
                        Swal.fire({
                            title: 'Eliminado',
                            text: 'El negocio ha sido removido del sistema.',
                            icon: 'success',
                            timer: 1500,
                            showConfirmButton: false,
                            borderRadius: '2rem'
                        });
                    }
                });
            }
        });
    };

    const RADIAN = Math.PI / 180;
    const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
        const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
        const x = cx + radius * Math.cos(-midAngle * RADIAN);
        const y = cy + radius * Math.sin(-midAngle * RADIAN);
        return (
            <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" className="text-[10px] font-bold">
                {`${(percent * 100).toFixed(0)}%`}
            </text>
        );
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                    <h2 className="font-black text-xl text-gray-800 uppercase tracking-tighter">Mi Panel de Negocios</h2>
                    <div className="flex bg-gray-100 p-1 rounded-2xl border border-gray-200 shadow-inner">
                        <button onClick={() => setActiveTab('mis-negocios')} className={`px-5 py-2 rounded-xl text-xs font-black uppercase transition-all ${activeTab === 'mis-negocios' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500'}`}>Mis Empresas</button>
                        <button onClick={() => setActiveTab('estadisticas')} className={`px-5 py-2 rounded-xl text-xs font-black uppercase transition-all ${activeTab === 'estadisticas' ? 'bg-white shadow-sm text-green-600' : 'text-gray-500'}`}>Estadísticas</button>
                    </div>
                </div>
            }
        >
            <Head title="Mi Panel - Dirempresa" />

            <div className="py-12 bg-slate-50 min-h-screen font-sans">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    
                    {activeTab === 'mis-negocios' && (
                        <div className="space-y-6 animate-in fade-in duration-500">
                            <div className="flex justify-end">
                                <Link 
                                    href={route('client.empresas.create')} 
                                    title="Agregar un nuevo negocio al sistema" 
                                    className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl hover:bg-blue-700 transition"
                                >
                                    + Registrar Nueva Empresa
                                </Link>
                            </div>

                            <div className="bg-white rounded-[2.5rem] shadow-xl border border-gray-100 p-8 overflow-x-auto">
                                <table className="w-full text-left border-separate border-spacing-y-3">
                                    <thead>
                                        <tr className="text-gray-400 text-[10px] uppercase font-black">
                                            <th className="px-6 py-3">Negocio</th>
                                            <th className="px-6 py-3">Rubro</th>
                                            <th className="px-6 py-3">Fecha Alta</th>
                                            <th className="px-6 py-3 text-center">Visitas</th>
                                            <th className="px-6 py-3 text-right w-48">Acciones</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {empresas.map(emp => (
                                            <tr key={emp.id} className="bg-slate-50/50 hover:bg-blue-50/30 transition-all group">
                                                <td className="px-6 py-4 rounded-l-2xl border-y border-l border-gray-100">
                                                    <div className="flex items-center gap-3">
                                                        <img src={emp.imagen || '/storage/default.jpg'} className="size-11 rounded-xl object-cover shadow-sm border-2 border-white" alt={emp.nombre} />
                                                        <div className="flex flex-col">
                                                            <span className="font-black text-gray-800 text-sm leading-none">{emp.nombre}</span>
                                                            <div className="flex items-center gap-2 mt-2">
                                                                <span className="text-[9px] text-gray-400 font-bold uppercase tracking-tighter">ID: {emp.id}</span>
                                                                {emp.facebook && (
                                                                    <a href={emp.facebook} target="_blank" title="Ver Facebook">
                                                                        <svg className="size-3 text-[#1877F2] hover:scale-125 transition" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                                                                    </a>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 border-y border-gray-100">
                                                    <span className="text-[9px] font-black uppercase bg-white px-3 py-1 rounded-lg text-slate-500 border border-slate-100">
                                                        {emp.categoria?.nombre}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 border-y border-gray-100">
                                                    <span className="text-xs font-bold text-gray-600">{emp.fecha_alta}</span>
                                                </td>
                                                <td className="px-6 py-4 border-y border-gray-100 text-center font-black text-blue-600">
                                                    {emp.visitas}
                                                </td>
                                                <td className="px-6 py-4 rounded-r-2xl border-y border-r border-gray-100 text-right space-x-2">
                                                    
                                                    {/* BOTÓN VER */}
                                                    <Link 
                                                        href={route('empresas.show', emp.id)} 
                                                        title="Ver vista pública del negocio" 
                                                        className="inline-flex items-center justify-center size-9 bg-white text-emerald-600 rounded-xl shadow-sm hover:bg-emerald-600 hover:text-white transition-all border border-emerald-50"
                                                    >
                                                        👁️
                                                    </Link>

                                                    {/* BOTÓN EDITAR */}
                                                    <Link 
                                                        href={route('client.empresas.edit', emp.id)} 
                                                        title="Editar datos y sucursales" 
                                                        className="inline-flex items-center justify-center size-9 bg-white text-blue-600 rounded-xl shadow-sm hover:bg-blue-600 hover:text-white transition-all border border-blue-50"
                                                    >
                                                        📝
                                                    </Link>

                                                    {/* BOTÓN ELIMINAR */}
                                                    <button 
                                                        onClick={() => handleDelete(emp)} 
                                                        title="Eliminar permanentemente" 
                                                        className="inline-flex items-center justify-center size-9 bg-white text-red-500 rounded-xl shadow-sm hover:bg-red-500 hover:text-white transition-all border border-red-50"
                                                    >
                                                        🗑️
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {/* TAB 2: ANALÍTICA */}
                    {activeTab === 'estadisticas' && (
                        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="bg-white p-8 rounded-[3rem] shadow-xl h-[500px] border border-gray-50">
                                    <h4 className="text-center text-xs font-black uppercase text-gray-400 mb-6 tracking-widest">Impacto de mis Negocios (% Visitas)</h4>
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie data={stats.visitasPorEmpresa} labelLine={false} label={renderCustomizedLabel} outerRadius={150} dataKey="value">
                                                {stats.visitasPorEmpresa.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} strokeWidth={5} stroke="#fff" />
                                                ))}
                                            </Pie>
                                            <Tooltip />
                                            <Legend verticalAlign="bottom" height={36}/>
                                        </PieChart>
                                    </ResponsiveContainer>
                                </div>
                                <div className="space-y-6">
                                    <div className="bg-blue-600 p-8 rounded-[2.5rem] text-white shadow-2xl border-b-8 border-blue-800">
                                        <p className="text-[10px] font-black uppercase opacity-60">Audiencia Total</p>
                                        <h3 className="text-6xl font-black mt-2">{stats.totalVisitas}</h3>
                                        <p className="text-xs mt-4 font-medium opacity-80 italic">Crecimiento orgánico en Formosa</p>
                                    </div>
                                    <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-gray-100">
                                        <h4 className="text-xs font-black uppercase text-gray-400 mb-4 tracking-tighter">Ranking de Mis Empresas</h4>
                                        {stats.topEmpresas.map((emp, i) => (
                                            <div key={emp.id} className="flex items-center justify-between py-4 border-b border-gray-50 last:border-none">
                                                <div className="flex items-center gap-2">
                                                    <span className="size-6 bg-slate-100 rounded-full flex items-center justify-center text-[10px] font-black text-slate-500">{i+1}</span>
                                                    <span className="text-sm font-bold text-gray-700">{emp.nombre}</span>
                                                </div>
                                                <span className="text-xs font-black text-blue-500 bg-blue-50 px-3 py-1 rounded-full">{emp.visitas} visitas</span>
                                            </div>
                                        ))}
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