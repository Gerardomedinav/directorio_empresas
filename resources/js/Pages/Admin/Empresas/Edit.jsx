import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link } from '@inertiajs/react';

export default function Edit({ auth, empresa, categorias }) {
    if (!empresa) return null;

    const { data, setData, put, processing, errors } = useForm({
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
        publicado: empresa.publicado ?? true,
        orden: empresa.orden || 0,
        visitas: empresa.visitas || 0,
        categoria_id: empresa.categoria_id || '',
        sucursales: empresa.sucursales || [],
    });

    const addSucursal = () => {
        setData('sucursales', [...data.sucursales, { nombre: '', direccion: '', telefono: '' }]);
    };

    const removeSucursal = (index) => {
        const newSucs = [...data.sucursales];
        newSucs.splice(index, 1);
        setData('sucursales', newSucs);
    };

    const handleSucursalChange = (index, field, value) => {
        const newSucs = [...data.sucursales];
        newSucs[index][field] = value;
        setData('sucursales', newSucs);
    };

    const submit = (e) => {
        e.preventDefault();
        put(route('admin.empresas.update', empresa.id));
    };

    // Estilo base para todos los inputs: Texto negro y bordes limpios
    const inputClass = "w-full rounded-xl border-gray-200 focus:ring-blue-500 text-black font-medium shadow-sm";
    const errorInputClass = "border-red-500 bg-red-50 text-red-900";

    const ErrorMsg = ({ message }) => (
        message ? <p className="text-red-600 text-[10px] font-bold uppercase mt-1 ml-2">⚠️ {message}</p> : null
    );

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex flex-col md:flex-row justify-between items-center w-full gap-4">
                    <div className="flex items-center gap-4">
                        {/* BOTÓN VOLVER AL PANEL */}
                        <Link 
                            href={route('admin.empresas.index')} 
                            className="p-2 bg-gray-900 text-white rounded-xl hover:bg-gray-700 transition-all shadow-md flex items-center gap-2 text-xs font-black uppercase tracking-widest"
                        >
                            ⬅️ Volver
                        </Link>
                        <h2 className="font-black text-xl text-gray-800 uppercase tracking-tighter">
                            Editor Maestro: {empresa.nombre}
                        </h2>
                    </div>

                    {/* BOTÓN PARA VER DETALLE PÚBLICO */}
                    <Link 
                        href={route('empresas.show', empresa.id)} 
                        className="bg-gray-100 text-gray-600 px-4 py-2 rounded-xl text-xs font-bold hover:bg-gray-200 transition border border-gray-200 shadow-sm"
                    >
                        👁️ Ver Detalle Público
                    </Link>
                </div>
            }
        >
            <Head title={`Admin - Editando ${empresa.nombre}`} />

            <div className="py-12 bg-gray-50 min-h-screen">
                <div className="max-w-6xl mx-auto sm:px-6 lg:px-8">
                    
                    {/* INFO DEL PROPIETARIO */}
                    <div className="mb-8 bg-blue-600 rounded-[2.5rem] p-6 text-white shadow-xl flex items-center justify-between border-b-8 border-blue-800">
                        <div className="flex items-center gap-4">
                            <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-md">
                                <span className="text-2xl">👤</span>
                            </div>
                            <div>
                                <p className="text-xs font-black uppercase tracking-widest opacity-70">Propietario de la Empresa</p>
                                <h4 className="text-xl font-bold">{empresa.user?.name || 'Usuario no asignado'}</h4>
                                <p className="text-sm opacity-80 font-medium">{empresa.user?.email}</p>
                            </div>
                        </div>
                        <div className="text-right hidden md:block">
                            <p className="text-xs font-black uppercase opacity-70 tracking-tighter">ID Registro</p>
                            <p className="text-2xl font-mono font-bold">#{empresa.id}</p>
                        </div>
                    </div>

                    <form onSubmit={submit} className="space-y-6 pb-20">
                        {/* SECCIÓN I: IDENTIDAD */}
                        <div className="bg-white p-8 shadow-xl rounded-[2.5rem] border border-gray-100">
                            <h3 className="text-blue-600 font-black uppercase text-sm mb-6 tracking-widest border-b pb-2">I. Información Básica</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="md:col-span-2">
                                    <label className="text-xs font-black uppercase text-gray-400">Nombre Comercial</label>
                                    <input 
                                        type="text" 
                                        value={data.nombre} 
                                        onChange={e => setData('nombre', e.target.value)} 
                                        className={`${inputClass} ${errors.nombre ? errorInputClass : ''}`} 
                                    />
                                    <ErrorMsg message={errors.nombre} />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="text-xs font-black uppercase text-gray-400">Descripción / Bio</label>
                                    <textarea 
                                        value={data.descripcion} 
                                        onChange={e => setData('descripcion', e.target.value)} 
                                        className={`${inputClass} h-24 ${errors.descripcion ? errorInputClass : ''}`} 
                                    />
                                    <ErrorMsg message={errors.descripcion} />
                                </div>
                                <div>
                                    <label className="text-xs font-black uppercase text-gray-400">Categoría</label>
                                    <select 
                                        value={data.categoria_id} 
                                        onChange={e => setData('categoria_id', e.target.value)} 
                                        className={`${inputClass} ${errors.categoria_id ? errorInputClass : ''}`}
                                    >
                                        <option value="">Seleccionar Categoría</option>
                                        {categorias.map(cat => (
                                            <option key={cat.id} value={cat.id}>{cat.nombre}</option>
                                        ))}
                                    </select>
                                    <ErrorMsg message={errors.categoria_id} />
                                </div>
                                <div>
                                    <label className="text-xs font-black uppercase text-gray-400">Email Corporativo</label>
                                    <input 
                                        type="email" 
                                        value={data.email} 
                                        onChange={e => setData('email', e.target.value)} 
                                        className={`${inputClass} ${errors.email ? errorInputClass : ''}`} 
                                    />
                                    <ErrorMsg message={errors.email} />
                                </div>
                            </div>
                        </div>

                        {/* SECCIÓN II: REDES SOCIALES */}
                        <div className="bg-white p-8 shadow-xl rounded-[2.5rem] border border-gray-100">
                            <h3 className="text-pink-600 font-black uppercase text-sm mb-6 tracking-widest border-b pb-2">II. Redes Sociales</h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {['web', 'facebook', 'instagram', 'X', 'youtube', 'ticktock'].map((red) => (
                                    <div key={red}>
                                        <label className="text-[10px] font-black uppercase text-gray-400">{red}</label>
                                        <input 
                                            type="text" 
                                            value={data[red] || ''} 
                                            onChange={e => setData(red, e.target.value)} 
                                            className={`${inputClass} bg-gray-50 text-sm ${errors[red] ? errorInputClass : ''}`} 
                                        />
                                        <ErrorMsg message={errors[red]} />
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* SECCIÓN III: SUCURSALES */}
                        <div className="bg-white p-8 shadow-xl rounded-[2.5rem] border border-gray-100">
                            <div className="flex justify-between items-center mb-6 border-b pb-2">
                                <h3 className="text-purple-600 font-black uppercase text-sm tracking-widest">III. Sucursales</h3>
                                <button type="button" onClick={addSucursal} className="bg-purple-600 text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase hover:bg-purple-700 transition shadow-lg">
                                    + Agregar Sucursal
                                </button>
                            </div>
                            <div className="space-y-4">
                                {data.sucursales.map((suc, index) => (
                                    <div key={index} className="p-4 bg-gray-50 rounded-2xl border border-gray-100 relative group">
                                        <button type="button" onClick={() => removeSucursal(index)} className="absolute -top-2 -right-2 bg-red-500 text-white size-6 rounded-full text-xs font-bold shadow-md opacity-0 group-hover:opacity-100 transition-opacity">×</button>
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                            <div>
                                                <input placeholder="Nombre" value={suc.nombre || ''} onChange={e => handleSucursalChange(index, 'nombre', e.target.value)} className={inputClass} />
                                                <ErrorMsg message={errors[`sucursales.${index}.nombre`]} />
                                            </div>
                                            <div>
                                                <input placeholder="Dirección" value={suc.direccion || ''} onChange={e => handleSucursalChange(index, 'direccion', e.target.value)} className={inputClass} />
                                                <ErrorMsg message={errors[`sucursales.${index}.direccion`]} />
                                            </div>
                                            <div>
                                                <input placeholder="Teléfono" value={suc.telefono || ''} onChange={e => handleSucursalChange(index, 'telefono', e.target.value)} className={inputClass} />
                                                <ErrorMsg message={errors[`sucursales.${index}.telefono`]} />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* SECCIÓN IV: SISTEMA */}
                        <div className="bg-white p-8 shadow-xl rounded-[2.5rem] border border-gray-100">
                            <h3 className="text-orange-600 font-black uppercase text-sm mb-6 tracking-widest border-b pb-2">IV. Métricas y Estado</h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center">
                                <div>
                                    <label className="text-xs font-black uppercase text-gray-400">Orden</label>
                                    <input type="number" value={data.orden} onChange={e => setData('orden', e.target.value)} className={inputClass} />
                                    <ErrorMsg message={errors.orden} />
                                </div>
                                <div>
                                    <label className="text-xs font-black uppercase text-gray-400">Visitas</label>
                                    <input type="number" value={data.visitas} onChange={e => setData('visitas', e.target.value)} className={inputClass} />
                                    <ErrorMsg message={errors.visitas} />
                                </div>
                                <div className="flex items-center space-x-2 pt-4">
                                    <input type="checkbox" checked={data.publicado} onChange={e => setData('publicado', e.target.checked)} className="rounded text-blue-600 size-5 cursor-pointer" />
                                    <span className="text-xs font-black uppercase text-gray-600">Publicado</span>
                                </div>
                            </div>
                        </div>

                        {/* BARRA DE ACCIONES FINAL */}
                        <div className="flex justify-end items-center gap-6 pt-6">
                            <Link href={route('admin.empresas.index')} className="text-xs font-black uppercase text-gray-400 hover:text-gray-900 transition tracking-widest">
                                Cancelar cambios
                            </Link>
                            <button 
                                type="submit" 
                                disabled={processing} 
                                className="bg-blue-600 text-white px-12 py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-blue-700 transition shadow-xl disabled:opacity-50"
                            >
                                {processing ? 'Actualizando...' : 'Guardar Cambios'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}