import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link } from '@inertiajs/react';

export default function Edit({ auth, empresa, categorias }) {
    const { data, setData, post, processing, errors } = useForm({
        _method: 'PUT',
        nombre: empresa.nombre || '',
        email: empresa.email || '',
        descripcion: empresa.descripcion || '',
        telefono: empresa.telefono || '',
        direccion: empresa.direccion || '',
        web: empresa.web || '',
        facebook: empresa.facebook || '',
        instagram: empresa.instagram || '',
        X: empresa.X || '',
        youtube: empresa.youtube || '',
        ticktock: empresa.ticktock || '',
        imagen: null,
        categoria_id: empresa.categoria_id || '',
        sucursales: empresa.sucursales || [],
    });

    const addSucursal = () => setData('sucursales', [...data.sucursales, { nombre: '', direccion: '', telefono: '' }]);
    const removeSucursal = (i) => {
        const n = [...data.sucursales];
        n.splice(i, 1);
        setData('sucursales', n);
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('client.empresas.update', empresa.id));
    };

    const inputClass = "w-full rounded-xl border-gray-300 text-black font-medium shadow-sm focus:ring-blue-500 focus:border-blue-500 transition-all";
    const labelClass = "text-[10px] font-black uppercase text-gray-500 ml-2 mb-1 block";

    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title={`Editando - ${empresa.nombre}`} />
            
            <div className="py-12 bg-slate-50 min-h-screen">
                <div className="max-w-5xl mx-auto sm:px-6 lg:px-8">
                    <form onSubmit={submit} className="space-y-8 pb-20">
                        
                        {/* I. IDENTIDAD E IMAGEN */}
                        <div className="bg-white p-8 shadow-2xl rounded-[3rem] border border-gray-100">
                            <h3 className="text-blue-600 font-black uppercase text-xs tracking-widest border-b pb-4 mb-6 text-center md:text-left">I. Identidad del Negocio</h3>
                            
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                <div className="space-y-4 text-center">
                                    <div className="aspect-square bg-slate-100 rounded-[2.5rem] overflow-hidden border-4 border-white shadow-xl mx-auto max-w-[200px] md:max-w-full">
                                        {data.imagen ? (
                                            <img src={URL.createObjectURL(data.imagen)} className="size-full object-cover" />
                                        ) : (
                                            <img src={empresa.imagen || '/storage/default.jpg'} className="size-full object-cover" />
                                        )}
                                    </div>
                                    <input type="file" onChange={e => setData('imagen', e.target.files[0])} className="text-[10px] block w-full text-slate-500 font-bold" />
                                    {errors.imagen && <p className="text-red-500 text-[10px] font-bold">{errors.imagen}</p>}
                                </div>

                                <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="md:col-span-2">
                                        <label className={labelClass}>Nombre Comercial</label>
                                        <input value={data.nombre} onChange={e => setData('nombre', e.target.value)} className={inputClass} />
                                        {errors.nombre && <p className="text-red-500 text-[10px] font-bold mt-1">{errors.nombre}</p>}
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className={labelClass}>Email Contacto</label>
                                        <input type="email" value={data.email} onChange={e => setData('email', e.target.value)} className={inputClass} />
                                        {errors.email && <p className="text-red-500 text-[10px] font-bold mt-1">{errors.email}</p>}
                                    </div>
                                    <div>
                                        <label className={labelClass}>Rubro</label>
                                        <select value={data.categoria_id} onChange={e => setData('categoria_id', e.target.value)} className={inputClass}>
                                            {categorias.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
                                        </select>
                                    </div>
                                    <div>
                                        <label className={labelClass}>Teléfono</label>
                                        <input value={data.telefono} onChange={e => setData('telefono', e.target.value)} className={inputClass} />
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className={labelClass}>Descripción Bio</label>
                                        <textarea value={data.descripcion} onChange={e => setData('descripcion', e.target.value)} className={`${inputClass} h-24`} />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* II. REDES SOCIALES */}
                        <div className="bg-white p-8 shadow-2xl rounded-[3rem] border border-gray-100">
                            <h3 className="text-pink-600 font-black uppercase text-xs tracking-widest border-b pb-4 mb-6">II. Presencia Digital</h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {['web', 'facebook', 'instagram', 'X', 'youtube', 'ticktock'].map((red) => (
                                    <div key={red}>
                                        <label className={labelClass}>{red}</label>
                                        <input value={data[red]} onChange={e => setData(red, e.target.value)} className={inputClass} placeholder="URL..." />
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* III. SUCURSALES */}
                        <div className="bg-white p-8 shadow-2xl rounded-[3rem] border border-gray-100">
                            <div className="flex justify-between items-center mb-6 border-b pb-4">
                                <h3 className="text-purple-600 font-black uppercase text-xs tracking-widest">III. Sucursales</h3>
                                <button type="button" onClick={addSucursal} className="bg-purple-600 text-white px-5 py-2 rounded-xl text-[10px] font-black hover:bg-purple-700 transition shadow-lg">+ Añadir</button>
                            </div>
                            <div className="space-y-4">
                                {data.sucursales.map((suc, i) => (
                                    <div key={i} className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100 grid grid-cols-1 md:grid-cols-3 gap-4 relative animate-in slide-in-from-right-2">
                                        <input placeholder="Nombre" value={suc.nombre} onChange={e => { const n = [...data.sucursales]; n[i].nombre = e.target.value; setData('sucursales', n); }} className={inputClass} />
                                        <input placeholder="Dirección" value={suc.direccion} onChange={e => { const n = [...data.sucursales]; n[i].direccion = e.target.value; setData('sucursales', n); }} className={inputClass} />
                                        <div className="flex gap-2">
                                            <input placeholder="Teléfono" value={suc.telefono} onChange={e => { const n = [...data.sucursales]; n[i].telefono = e.target.value; setData('sucursales', n); }} className={inputClass} />
                                            <button type="button" onClick={() => removeSucursal(i)} className="bg-red-500 text-white px-4 rounded-xl font-bold hover:bg-red-600 transition">×</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* IV. BOTONES REDISEÑADOS (MÁS VIVOS) */}
                        <div className="flex flex-col md:flex-row items-center justify-end gap-4 pt-6">
                            
                            <Link 
                                href={route('client.dashboard')}
                                className="w-full md:w-auto order-2 md:order-1 px-10 py-5 rounded-[2rem] border-2 border-gray-300 text-gray-700 font-black text-[11px] uppercase tracking-widest hover:bg-white hover:border-red-500 hover:text-red-500 transition-all duration-300 text-center shadow-sm"
                            >
                                Cancelar Edición
                            </Link>

                            <button 
                                type="submit" 
                                disabled={processing} 
                                className="w-full md:w-auto order-1 md:order-2 bg-blue-600 text-white px-16 py-5 rounded-[2rem] font-black text-[11px] uppercase tracking-[0.2em] shadow-xl hover:bg-blue-700 hover:scale-[1.01] active:scale-95 transition-all duration-300 disabled:opacity-50"
                            >
                                {processing ? "Guardando..." : "Guardar Cambios"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}