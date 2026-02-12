import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link } from '@inertiajs/react';

export default function Create({ auth, categorias }) {
    const { data, setData, post, processing, errors } = useForm({
        nombre: '', email: '', descripcion: '', telefono: '', direccion: '',
        web: '', facebook: '', instagram: '', X: '', youtube: '', ticktock: '',
        imagen: null, categoria_id: '', sucursales: []
    });

    const addSucursal = () => setData('sucursales', [...data.sucursales, { nombre: '', direccion: '', telefono: '' }]);
    const removeSucursal = (i) => {
        const n = [...data.sucursales]; n.splice(i, 1); setData('sucursales', n);
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('client.empresas.store'));
    };

    const inputClass = "w-full rounded-xl border-gray-200 text-black font-medium shadow-sm focus:ring-blue-500";
    const labelClass = "text-[10px] font-black uppercase text-gray-400 ml-2 mb-1 block";

    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="Alta de Negocio" />
            <div className="py-12 bg-slate-50 min-h-screen">
                <div className="max-w-5xl mx-auto sm:px-6 lg:px-8">
                    <form onSubmit={submit} className="space-y-8">
                        
                        {/* I. DATOS DE IDENTIDAD */}
                        <div className="bg-white p-8 shadow-2xl rounded-[3rem] border border-gray-100">
                            <h3 className="text-blue-600 font-black uppercase text-xs tracking-widest border-b pb-4 mb-6">I. Datos del Negocio</h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="space-y-4">
                                    <label className={labelClass}>Imagen Principal</label>
                                    <div className="aspect-square bg-slate-100 rounded-3xl overflow-hidden border-2 border-dashed border-slate-200 flex items-center justify-center">
                                        {data.imagen ? <img src={URL.createObjectURL(data.imagen)} className="size-full object-cover" /> : <span className="text-slate-400 font-bold">PREVIEW</span>}
                                    </div>
                                    <input type="file" onChange={e => setData('imagen', e.target.files[0])} className="text-[10px] block w-full text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-blue-600 file:text-white" />
                                    {errors.imagen && <p className="text-red-500 text-[10px] font-bold">{errors.imagen}</p>}
                                </div>
                                <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="md:col-span-2">
                                        <label className={labelClass}>Nombre Comercial</label>
                                        <input value={data.nombre} onChange={e => setData('nombre', e.target.value)} className={inputClass} maxLength="50" />
                                        {errors.nombre && <p className="text-red-500 text-[10px] font-bold">{errors.nombre}</p>}
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className={labelClass}>Email (Obligatorio)</label>
                                        <input type="email" value={data.email} onChange={e => setData('email', e.target.value)} className={inputClass} maxLength="50" />
                                        {errors.email && <p className="text-red-500 text-[10px] font-bold">{errors.email}</p>}
                                    </div>
                                    <div>
                                        <label className={labelClass}>Rubro</label>
                                        <select value={data.categoria_id} onChange={e => setData('categoria_id', e.target.value)} className={inputClass}>
                                            <option value="">Seleccione...</option>
                                            {categorias.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
                                        </select>
                                    </div>
                                    <div>
                                        <label className={labelClass}>Teléfono</label>
                                        <input value={data.telefono} onChange={e => setData('telefono', e.target.value)} className={inputClass} maxLength="20" />
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className={labelClass}>Dirección Principal</label>
                                        <input value={data.direccion} onChange={e => setData('direccion', e.target.value)} className={inputClass} maxLength="100" />
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className={labelClass}>Descripción / Bio</label>
                                        <textarea value={data.descripcion} onChange={e => setData('descripcion', e.target.value)} className={`${inputClass} h-24`} />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* II. REDES SOCIALES */}
                        <div className="bg-white p-8 shadow-2xl rounded-[3rem] border border-gray-100">
                            <h3 className="text-pink-600 font-black uppercase text-xs tracking-widest border-b pb-4 mb-6">II. Redes Sociales y Web</h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {['web', 'facebook', 'instagram', 'X', 'youtube', 'ticktock'].map((field) => (
                                    <div key={field}>
                                        <label className={labelClass}>{field}</label>
                                        <input 
                                            placeholder={`URL de ${field}`} 
                                            value={data[field]} 
                                            onChange={e => setData(field, e.target.value)} 
                                            className={inputClass} 
                                        />
                                        {errors[field] && <p className="text-red-500 text-[10px] font-bold">{errors[field]}</p>}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* III. SUCURSALES */}
                        <div className="bg-white p-8 shadow-2xl rounded-[3rem] border border-gray-100">
                            <div className="flex justify-between items-center mb-6 border-b pb-4">
                                <h3 className="text-purple-600 font-black uppercase text-xs tracking-widest">III. Sucursales Extras</h3>
                                <button type="button" onClick={addSucursal} className="bg-purple-600 text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase hover:bg-purple-700 transition shadow-lg">
                                    + Sucursal
                                </button>
                            </div>
                            <div className="space-y-4">
                                {data.sucursales.map((suc, i) => (
                                    <div key={i} className="p-4 bg-slate-50 rounded-2xl grid grid-cols-1 md:grid-cols-3 gap-4 relative animate-in slide-in-from-right-2">
                                        <input placeholder="Nombre (Ej: Suc. Norte)" value={suc.nombre} onChange={e => { const n = [...data.sucursales]; n[i].nombre = e.target.value; setData('sucursales', n); }} className={inputClass} />
                                        <input placeholder="Dirección Exacta" value={suc.direccion} onChange={e => { const n = [...data.sucursales]; n[i].direccion = e.target.value; setData('sucursales', n); }} className={inputClass} />
                                        <div className="flex gap-2">
                                            <input placeholder="Teléfono" value={suc.telefono} onChange={e => { const n = [...data.sucursales]; n[i].telefono = e.target.value; setData('sucursales', n); }} className={inputClass} />
                                            <button type="button" onClick={() => removeSucursal(i)} className="bg-red-500 text-white px-4 rounded-xl font-bold">×</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="flex justify-end pb-20">
                            <button 
                                type="submit" 
                                disabled={processing} 
                                className="w-full md:w-auto bg-blue-600 text-white px-16 py-5 rounded-[2rem] font-black uppercase text-xs tracking-[0.2em] shadow-2xl hover:bg-blue-700 transition-all"
                            >
                                {processing ? 'Verificando Registro...' : 'Dar de Alta mi Negocio'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}