import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import GradientBackground from '@/components/ui/gradient-background';
import Footer from '@/Components/Footer';
import Navbar from '@/Components/Navbar';

export default function Show({ auth, empresa, relacionadas = [], todas_las_empresas = [], categorias = [] }) {
    // 1. ESTADOS
    const [sucursalActiva, setSucursalActiva] = useState({
        nombre: 'Casa Central',
        direccion: empresa?.direccion || '',
        telefono: empresa?.telefono || ''
    });

    const [busqueda, setBusqueda] = useState('');
    const [mostrarBusqueda, setMostrarBusqueda] = useState(false);

    // 2. FUNCIONES AUXILIARES (Declaradas una sola vez)
    const formatUrl = (url) => {
        if (!url) return "#";
        return url.startsWith('http://') || url.startsWith('https://') ? url : `https://${url}`;
    };

    const obtenerLinkWhatsapp = (num) => {
        if (!num) return "#";
        const limpio = num.replace(/\D/g, ''); 
        const conPrefijo = limpio.startsWith('54') ? limpio : `54${limpio}`;
        return `https://wa.me/${conPrefijo}?text=Hola!%20Vi%20tu%20sucursal%20${sucursalActiva.nombre}%20en%20el%20Directorio%20Formosa`;
    };

    // 3. LÓGICA DE BÚSQUEDA Y MAPAS
    const resultados = (busqueda.length > 1 && Array.isArray(todas_las_empresas))
        ? todas_las_empresas.filter(e => e.nombre?.toLowerCase().includes(busqueda.toLowerCase())).slice(0, 5)
        : [];

    if (!empresa) return <div className="p-20 text-center font-sans">Cargando...</div>;

    const queryMap = encodeURIComponent(`${sucursalActiva.direccion}, Formosa, Argentina`);
    const googleMapsEmbedUrl = `https://maps.google.com/maps?q=${queryMap}&t=&z=16&ie=UTF8&iwloc=B&output=embed`;
    const googleMapsNavUrl = `https://www.google.com/maps/dir/?api=1&destination=${queryMap}`;

    return (
        <>
            <Head title={`${empresa.nombre} - Directorio Formosa`} />
            <GradientBackground backdropBlurAmount="xl" className="min-h-screen bg-white/10 pb-20">
                <div className="relative z-10 text-gray-900 font-sans">
                    <Navbar auth={auth} categorias={categorias} />

                    {/* BUSCADOR */}
                    <div className="w-full bg-gradient-to-b from-white/40 to-transparent py-10 px-6">
                        <div className="max-w-xl mx-auto relative">
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-xl">🔍</div>
                                <input 
                                    type="text" 
                                    placeholder="¿Buscas otra empresa?..."
                                    className="w-full pl-14 pr-6 py-4 bg-white border-none rounded-3xl shadow-2xl focus:ring-4 focus:ring-blue-500/20 transition-all outline-none text-lg font-medium text-gray-800"
                                    value={busqueda}
                                    onChange={(e) => { setBusqueda(e.target.value); setMostrarBusqueda(true); }}
                                />
                                {/* Resultados de búsqueda dropdown */}
                                <AnimatePresence>
                                    {mostrarBusqueda && resultados.length > 0 && (
                                        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="absolute w-full bg-white mt-2 rounded-2xl shadow-2xl z-50 overflow-hidden border border-gray-100">
                                            {resultados.map(res => (
                                                <Link key={res.id} href={route('empresas.show', res.id)} className="block p-4 hover:bg-blue-50 transition-colors border-b border-gray-50 last:border-none">
                                                    <span className="font-bold text-gray-800">{res.nombre}</span>
                                                </Link>
                                            ))}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>

                    <div className="max-w-6xl mx-auto px-6">
                        {/* CARD INFO PRINCIPAL */}
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white/80 backdrop-blur-3xl rounded-[3.5rem] p-8 md:p-12 shadow-2xl border border-white mb-8">
                            <div className="flex flex-col lg:flex-row gap-12 items-center lg:items-start text-left">
                                <div className="flex-none w-[320px] h-[320px] relative">
                                    <img src={empresa.imagen || '/storage/default.jpg'} className="w-full h-full object-cover rounded-[2.5rem] shadow-2xl border-4 border-white" alt={empresa.nombre} />
                                    <div className="absolute -bottom-4 -right-4 bg-blue-600 text-white p-4 rounded-3xl shadow-xl font-black text-center min-w-[100px]">
                                        <p className="text-[10px] uppercase opacity-80 leading-none">Visitas</p>
                                        <p className="text-xl">{empresa.visitas || 0}</p>
                                    </div>
                                </div>

                                <div className="flex-1 space-y-6">
                                    <span className="bg-blue-600 text-white px-5 py-2 rounded-full text-xs font-black uppercase tracking-widest">{empresa.categoria?.nombre || "General"}</span>
                                    <h1 className="text-6xl font-black text-gray-900 tracking-tighter leading-none">{empresa.nombre}</h1>
                                    <p className="text-2xl text-gray-600 font-medium italic leading-relaxed">"{empresa.descripcion}"</p>
                                    
                                    <div className="flex items-center gap-4 pt-4">
                                        <div className="flex-1 bg-white/50 p-6 rounded-3xl border border-white flex items-center gap-4 text-left shadow-sm">
                                            <span className="text-3xl text-blue-600">📍</span>
                                            <div>
                                                <p className="text-[10px] text-blue-600 font-black uppercase tracking-widest">Ubicación Seleccionada</p>
                                                <p className="text-lg font-bold text-gray-800">{sucursalActiva.nombre} - {sucursalActiva.direccion}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* SELECTOR DE SUCURSALES */}
                        {empresa.sucursales && empresa.sucursales.length > 0 && (
                            <div className="mb-8 flex flex-wrap gap-3">
                                <button 
                                    onClick={() => setSucursalActiva({ nombre: 'Casa Central', direccion: empresa.direccion, telefono: empresa.telefono })}
                                    className={`px-6 py-3 rounded-2xl font-bold transition-all border ${sucursalActiva.direccion === empresa.direccion ? 'bg-blue-600 text-white border-blue-600 shadow-lg' : 'bg-white/50 text-gray-700 border-white hover:bg-white'}`}
                                >
                                    🏢 Casa Central
                                </button>
                                {empresa.sucursales.map((suc) => (
                                    <button 
                                        key={suc.id}
                                        onClick={() => setSucursalActiva({ nombre: suc.nombre, direccion: suc.direccion, telefono: suc.telefono })}
                                        className={`px-6 py-3 rounded-2xl font-bold transition-all border ${sucursalActiva.direccion === suc.direccion ? 'bg-blue-600 text-white border-blue-600 shadow-lg' : 'bg-white/50 text-gray-700 border-white hover:bg-white'}`}
                                    >
                                        📍 {suc.nombre || 'Sucursal'}
                                    </button>
                                ))}
                            </div>
                        )}

                        {/* MAPA Y CONTACTO */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {/* COLUMNA MAPA */}
                            <div className="md:col-span-2 flex flex-col gap-4">
                                <div className="bg-white/40 backdrop-blur-xl p-4 rounded-[3rem] border border-white shadow-xl h-[450px] overflow-hidden">
                                    <iframe 
                                        key={sucursalActiva.direccion} 
                                        width="100%" height="100%" frameBorder="0" style={{ border: 0 }}
                                        allowFullScreen="" loading="lazy"
                                        src={googleMapsEmbedUrl}
                                        className="rounded-[2.2rem]"
                                    ></iframe>
                                </div>
                                <motion.a 
                                    whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                                    href={googleMapsNavUrl} target="_blank"
                                    className="w-full bg-blue-600 text-white py-5 rounded-[2rem] font-black text-center shadow-xl flex items-center justify-center gap-3 uppercase tracking-widest text-sm"
                                >
                                    🚗 ¿Cómo llegar a {sucursalActiva.nombre}?
                                </motion.a>
                            </div>

                            {/* COLUMNA CONTACTO */}
                            <div className="bg-white/40 backdrop-blur-xl p-8 rounded-[3rem] border border-white shadow-xl flex flex-col gap-4 h-fit">
                                <h3 className="text-xl font-black text-gray-900 border-b border-blue-200 pb-2 text-left uppercase tracking-widest">📲 Contacto</h3>

                                {sucursalActiva.telefono && (
                                    <div className="flex flex-col gap-3">
                                        <div className="relative">
                                            <motion.div className="absolute inset-0 bg-green-500 rounded-2xl z-0" animate={{ scale: [1, 1.05, 1.2], opacity: [0.5, 0.3, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }} />
                                            <motion.a 
                                                whileHover={{ scale: 1.03 }}
                                                href={obtenerLinkWhatsapp(sucursalActiva.telefono)}
                                                target="_blank"
                                                className="relative z-10 flex items-center justify-between p-4 bg-green-500 text-white rounded-2xl shadow-lg transition-all"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <span className="text-2xl font-bold">💬</span>
                                                    <span className="font-bold uppercase">WhatsApp</span>
                                                </div>
                                                <span className="text-[10px] font-black uppercase bg-white/20 px-2 py-1 rounded-lg">Online</span>
                                            </motion.a>
                                        </div>

                                        <motion.a 
                                            whileHover={{ scale: 1.03 }}
                                            href={`tel:${sucursalActiva.telefono}`}
                                            className="flex items-center gap-3 p-4 bg-white/60 rounded-2xl border border-white hover:bg-blue-600 hover:text-white transition-all group"
                                        >
                                            <span className="text-xl group-hover:scale-110 transition-transform">📞</span>
                                            <div className="flex flex-col text-left">
                                                <span className="text-[10px] uppercase font-black opacity-60">Llamar ahora</span>
                                                <span className="font-bold">{sucursalActiva.telefono}</span>
                                            </div>
                                        </motion.a>
                                    </div>
                                )}

                                {/* EMAIL Y REDES SOCIALES */}
                                <div className="mt-4 space-y-3">
                                    {empresa.email && (
                                        <a href={`mailto:${empresa.email}`} className="flex items-center gap-3 p-4 bg-white border border-gray-100 text-gray-700 rounded-2xl font-bold shadow-sm hover:bg-blue-50 hover:text-blue-600 transition-all text-sm truncate">
                                            <span className="text-xl">📧</span> {empresa.email}
                                        </a>
                                    )}

                                    <div className="grid grid-cols-1 gap-2">
                                        {empresa.web && (
                                            <a href={formatUrl(empresa.web)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 bg-gray-800 text-white rounded-xl font-bold text-xs truncate">🌐 Sitio Web</a>
                                        )}
                                        {empresa.facebook && (
                                            <a href={formatUrl(empresa.facebook)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 bg-[#1877F2] text-white rounded-xl font-bold text-xs truncate">fb Facebook</a>
                                        )}
                                        {empresa.instagram && (
                                            <a href={formatUrl(empresa.instagram)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 text-white rounded-xl font-bold text-xs truncate">ig Instagram</a>
                                        )}
                                        {empresa.X && (
                                            <a href={formatUrl(empresa.X)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 bg-black text-white rounded-xl font-bold text-xs truncate">𝕏 Twitter</a>
                                        )}
                                        {empresa.youtube && (
                                            <a href={formatUrl(empresa.youtube)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 bg-[#FF0000] text-white rounded-xl font-bold text-xs truncate">yt YouTube</a>
                                        )}
                                        {empresa.ticktock && (
                                            <a href={formatUrl(empresa.ticktock)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 bg-black text-white border-x-2 border-cyan-400 rounded-xl font-bold text-xs truncate">tk TikTok</a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </GradientBackground>
            <Footer />
        </>
    );
}