import React from 'react';
import ApplicationLogo from '@/Components/ApplicationLogo';

export default function Footer() {
    return (
        <footer className="bg-white/90 backdrop-blur-sm border-t border-gray-100 py-6"> {/* Padding reducido de py-16 a py-6 */}
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
                
                {/* LOGO Y NOMBRE COMPACTO */}
                <div className="flex items-center gap-4">
                    <ApplicationLogo className="!h-12 opacity-90" /> {/* Logo más pequeño */}
                    <div className="hidden sm:block border-l border-gray-200 h-8"></div>
                    <div className="text-left">
                        <h3 className="text-sm font-black text-gray-900 uppercase tracking-tight">
                            Directorio Formosa
                        </h3>
                        <p className="text-[10px] text-gray-500 font-medium">
                            Potenciando el crecimiento digital local.
                        </p>
                    </div>
                </div>

                {/* CRÉDITOS Y LINKEDIN COMPACTOS */}
                <div className="flex flex-col items-center md:items-end gap-1">
                    <a 
                        href="https://www.linkedin.com/in/gerardomedinav" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="group flex items-center gap-2 hover:bg-blue-50 px-3 py-1.5 rounded-xl transition-all"
                    >
                        <span className="text-xs text-gray-500 group-hover:text-blue-700 font-bold">
                            Desarrollado por <span className="text-blue-600">Gerardo Medina</span>
                        </span>
                        <div className="bg-[#0077B5] p-1 rounded-md group-hover:scale-110 transition-transform">
                            <svg className="w-3 h-3 fill-white" viewBox="0 0 24 24">
                                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-1.337-.025-3.041-1.852-3.041-1.854 0-2.139 1.448-2.139 2.944v5.701h-3v-11h2.88v1.503h.042c.4-.758 1.378-1.554 2.83-1.554 3.028 0 3.589 1.993 3.589 4.585v6.911z"/>
                            </svg>
                        </div>
                    </a>
                    <p className="text-[10px] text-gray-400">
                        © 2026 Todos los derechos reservados.
                    </p>
                </div>

            </div>
        </footer>
    );
}