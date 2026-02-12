import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '@/Components/Navbar';
import Footer from '@/Components/Footer';
import GradientBackground from '@/components/ui/gradient-background';
import CategoriaGrid from '@/Components/CategoriaGrid';

export default function Index({ auth, categoria, empresas, categorias }) {
    const [busqueda, setBusqueda] = useState('');

    const formatLabel = (label) => {
        if (label.includes('Previous')) return '«';
        if (label.includes('Next')) return '»';
        return label;
    };

    const empresasFiltradas = empresas?.data?.filter(emp => 
        emp.nombre.toLowerCase().includes(busqueda.toLowerCase())
    ) || [];

    return (
        <>
            <Head title={`Rubro ${categoria.nombre} - Formosa`} />
            
            <GradientBackground backdropBlurAmount="xl" className="min-h-screen bg-white/10 pb-20">
                <div className="relative z-10 text-gray-900 font-sans">
                    
                    <Navbar auth={auth} categorias={categorias} />

                    <div className="max-w-7xl mx-auto px-6 pt-16">
                        
                        <div className="text-center mb-12">
                            <motion.span 
                                initial={{ scale: 0, rotate: -20 }} 
                                animate={{ scale: 1, rotate: 0 }}
                                className="text-7xl block mb-6 drop-shadow-lg"
                            >
                                {categoria.icono || '🏢'}
                            </motion.span>
                            <h1 className="text-6xl font-black text-gray-900 tracking-tighter uppercase leading-none">
                                {categoria.nombre}
                            </h1>
                            <div className="h-1.5 w-24 bg-blue-600 mx-auto mt-6 rounded-full"></div>
                        </div>

                        <div className="max-w-md mx-auto mb-16 relative group">
                            <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-blue-500">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>
                            <input 
                                type="text"
                                placeholder={`Buscar en ${categoria.nombre}...`}
                                className="w-full pl-14 pr-6 py-4 bg-white/60 backdrop-blur-xl border border-white/40 rounded-3xl shadow-xl focus:ring-4 focus:ring-blue-500/20 focus:bg-white transition-all outline-none text-gray-800 font-bold"
                                value={busqueda}
                                onChange={(e) => setBusqueda(e.target.value)}
                            />
                        </div>

                        <div className="min-h-[400px]">
                            {empresasFiltradas.length > 0 ? (
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                                    <AnimatePresence>
                                        {empresasFiltradas.map((emp) => (
                                            <motion.div 
                                                key={emp.id}
                                                layout
                                                initial={{ opacity: 0, scale: 0.9 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                exit={{ opacity: 0, scale: 0.9 }}
                                                transition={{ duration: 0.3 }}
                                            >
                                                <div className="group flex flex-col bg-white/60 backdrop-blur-2xl rounded-[3rem] p-6 border border-white shadow-xl hover:shadow-2xl hover:bg-white transition-all duration-300 h-full relative">
                                                    
                                                    {/* IMAGEN Y CONTADOR */}
                                                    <Link href={route('empresas.show', emp.id)} className="relative overflow-hidden rounded-[2.2rem] mb-6 aspect-video block">
                                                        <img 
                                                            src={emp.imagen || '/storage/default.jpg'} 
                                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                                                            alt={emp.nombre} 
                                                        />
                                                        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-blue-700 px-4 py-1.5 rounded-2xl text-xs font-black shadow-sm">
                                                            👁 {emp.visitas}
                                                        </div>
                                                    </Link>
                                                    
                                                    {/* INFO EMPRESA */}
                                                    <Link href={route('empresas.show', emp.id)}>
                                                        <h3 className="text-2xl font-black text-gray-900 mb-2 leading-tight group-hover:text-blue-700 transition-colors">
                                                            {emp.nombre}
                                                        </h3>
                                                    </Link>
                                                    
                                                    <p className="text-gray-600 line-clamp-2 text-sm mb-6 font-medium leading-relaxed">
                                                        {emp.descripcion}
                                                    </p>

                                                    {/* SECCIÓN DE REDES SOCIALES (ICONOS) */}
                                                    <div className="flex items-center gap-3 mb-6">
                                                        {emp.facebook && (
                                                            <a href={emp.facebook} target="_blank" className="bg-[#1877F2]/10 p-2.5 rounded-xl text-[#1877F2] hover:bg-[#1877F2] hover:text-white transition-all shadow-sm" title="Facebook">
                                                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                                                            </a>
                                                        )}
                                                        {emp.instagram && (
                                                            <a href={emp.instagram} target="_blank" className="bg-pink-50 p-2.5 rounded-xl text-pink-600 hover:bg-pink-600 hover:text-white transition-all shadow-sm" title="Instagram">
                                                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                                                            </a>
                                                        )}
                                                        {emp.telefono && (
                                                            <a href={`https://wa.me/${emp.telefono}`} target="_blank" className="bg-green-50 p-2.5 rounded-xl text-green-600 hover:bg-green-600 hover:text-white transition-all shadow-sm" title="WhatsApp">
                                                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.937 3.659 1.432 5.623 1.432h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                                                            </a>
                                                        )}
                                                    </div>
                                                    
                                                    {/* BOTÓN INFERIOR */}
                                                    <div className="flex items-center justify-between pt-4 border-t border-gray-100 mt-auto">
                                                        <Link href={route('empresas.show', emp.id)} className="text-blue-600 font-black text-xs uppercase tracking-widest hover:translate-x-1 transition-transform">
                                                            Ver detalle ➔
                                                        </Link>
                                                        <span className="text-gray-400 text-[10px] font-bold uppercase">{emp.direccion || 'Formosa'}</span>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </AnimatePresence>
                                </div>
                            ) : (
                                <motion.div 
                                    initial={{ opacity: 0 }} 
                                    animate={{ opacity: 1 }} 
                                    className="text-center py-20 bg-white/40 backdrop-blur-xl rounded-[3.5rem] border border-white shadow-inner"
                                >
                                    <p className="text-2xl font-bold text-gray-400 uppercase tracking-tighter">No hay coincidencias para "{busqueda}"</p>
                                </motion.div>
                            )}
                        </div>

                        {busqueda === '' && empresas.links && empresas.links.length > 3 && (
                            <div className="mt-20 flex justify-center flex-wrap gap-3">
                                {empresas.links.map((link, i) => (
                                    <Link
                                        key={i}
                                        href={link.url}
                                        className={`px-5 py-3 rounded-2xl font-black transition-all duration-300 text-sm ${
                                            link.active 
                                            ? 'bg-blue-600 text-white shadow-xl shadow-blue-200 scale-110' 
                                            : 'bg-white/70 text-gray-600 hover:bg-blue-50 border border-white'
                                        } ${!link.url && 'opacity-30 cursor-not-allowed pointer-events-none'}`}
                                        dangerouslySetInnerHTML={{ __html: formatLabel(link.label) }}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
                
                <div className="mt-20">
                    <CategoriaGrid categorias={categorias} />
                </div>

            </GradientBackground>
            <Footer />
        </>
    );
}