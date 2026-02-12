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

    // 2. FUNCIONES AUXILIARES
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

    // 3. LÓGICA DE BÚSQUEDA
    const resultados = (busqueda.length > 1 && Array.isArray(todas_las_empresas))
        ? todas_las_empresas.filter(e => e.nombre?.toLowerCase().includes(busqueda.toLowerCase())).slice(0, 5)
        : [];

    if (!empresa) return <div className="p-20 text-center font-sans">Cargando...</div>;

    const queryMap = encodeURIComponent(`${sucursalActiva.direccion}, Formosa, Argentina`);
    const googleMapsEmbedUrl = `https://www.google.com/maps/embed/v1/place?key=TU_API_KEY_AQUI&q=${queryMap}`; 
    // Nota: Si no tenés API Key, usá: `https://maps.google.com/maps?q=${queryMap}&output=embed`
    const googleMapsNavUrl = `https://www.google.com/maps/search/?api=1&query=${queryMap}`;

    return (
        <>
            <Head title={`${empresa.nombre} - Directorio Formosa`} />
            <GradientBackground backdropBlurAmount="xl" className="min-h-screen bg-white/10 pb-20">
                <div className="relative z-10 text-gray-900 font-sans">
                    <Navbar auth={auth} categorias={categorias} />

                    {/* BUSCADOR SUPERIOR */}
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
                        {(empresa.sucursales && empresa.sucursales.length > 0) && (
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
                                        src={`https://maps.google.com/maps?q=${queryMap}&output=embed`}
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

                            {/* COLUMNA CONTACTO Y REDES */}
                            <div className="bg-white/40 backdrop-blur-xl p-8 rounded-[3rem] border border-white shadow-xl flex flex-col gap-6 h-fit">
                                <h3 className="text-xl font-black text-gray-900 border-b border-blue-200 pb-2 text-left uppercase tracking-widest">📲 Contacto</h3>

                                {/* WHATSAPP DINÁMICO */}
                                {sucursalActiva.telefono && (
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
                                )}

                                {/* REDES SOCIALES CON ICONOS OFICIALES */}
                                <div className="space-y-3">
                                    {empresa.email && (
                                        <a href={`mailto:${empresa.email}`} className="flex items-center gap-3 p-4 bg-white border border-gray-100 text-gray-700 rounded-2xl font-bold shadow-sm hover:bg-blue-50 hover:text-blue-600 transition-all text-sm truncate">
                                            <span>📧</span> {empresa.email}
                                        </a>
                                    )}

                                    {/* FACEBOOK */}
                                    {empresa.facebook && (
                                        <a href={formatUrl(empresa.facebook)} target="_blank" className="flex items-center gap-3 p-4 bg-[#1877F2] text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:brightness-110 transition-all shadow-lg group">
                                            <svg className="w-5 h-5 fill-white group-hover:scale-110 transition-transform" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                                            Facebook
                                        </a>
                                    )}

                                    {/* INSTAGRAM */}
                                    {empresa.instagram && (
                                        <a href={formatUrl(empresa.instagram)} target="_blank" className="flex items-center gap-3 p-4 bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:brightness-110 transition-all shadow-lg group">
                                            <svg className="w-5 h-5 fill-white group-hover:scale-110 transition-transform" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                                            Instagram
                                        </a>
                                    )}

                                    {/* TIKTOK */}
                                    {empresa.ticktock && (
                                        <a href={formatUrl(empresa.ticktock)} target="_blank" className="flex items-center gap-3 p-4 bg-black text-white rounded-2xl font-black text-xs uppercase tracking-widest border-r-4 border-cyan-400 hover:border-pink-500 transition-all shadow-lg group">
                                            <span className="text-lg group-hover:scale-125 transition-transform">🎵</span> TikTok
                                        </a>
                                    )}

                                    {/* WEB */}
                                    {empresa.web && (
                                        <a href={formatUrl(empresa.web)} target="_blank" className="flex items-center gap-3 p-4 bg-gray-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-black transition-all shadow-lg group">
                                            <span className="text-lg group-hover:rotate-12 transition-transform">🌐</span> Sitio Web
                                        </a>
                                    )}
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