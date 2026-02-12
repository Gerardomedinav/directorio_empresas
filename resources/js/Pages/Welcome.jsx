import { Head, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import axios from 'axios';
import ThreeDImageCarousel from "../components/ui/three-d-image-carousel";
import GradientBackground from '../components/ui/gradient-background';
import Footer from '@/Components/Footer';
import Navbar from '@/Components/Navbar'; 
import EmpresaCard from '../components/EmpresaCard'; 
import CategoriaGrid from '@/Components/CategoriaGrid';
import ApplicationLogo from '@/Components/ApplicationLogo';

export default function Welcome({ auth }) {
    const [listaCategorias, setListaCategorias] = useState([]);
    const [listaEmpresas, setListaEmpresas] = useState([]); 

    useEffect(() => {
        axios.get('/api/v1/categorias').then(res => setListaCategorias(res.data.data));
        axios.get('/api/v1/empresas').then(res => setListaEmpresas(res.data.data || []));
    }, []);

    const slides = [
        { id: 1, src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800", href: "#" },
        { id: 2, src: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800", href: "#" },
        { id: 3, src: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800", href: "#" },
        { id: 4, src: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800", href: "#" },
        { id: 5, src: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=800", href: "#" },
    ];

    return (
        <>
            <Head title="Directorio de Empresas Formoseñas" />
            
            <GradientBackground backdropBlurAmount="xl" className="bg-white/10">
                <div className="relative z-10 text-gray-900 font-sans selection:bg-blue-500 selection:text-white">
                    
                    <Navbar auth={auth} categorias={listaCategorias} />

                    <header className="pt-16 pb-20 overflow-hidden">
                        <div className="max-w-7xl mx-auto px-6 lg:px-8">
                            
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                                
                                {/* COLUMNA IZQUIERDA: TODO CENTRADO EN SU EJE */}
                                <motion.div 
                                    initial={{ opacity: 0, x: -50 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.8 }}
                                    className="flex flex-col items-center text-center lg:items-center"
                                >
                                    {/* LOGO CENTRADO SOBRE LA FRASE */}
                                    <motion.div 
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: 0.2, type: "spring" }}
                                        className="mb-6"
                                    >
                                        <Link href="/">
                                            <ApplicationLogo className="!h-36 drop-shadow-2xl hover:scale-105 transition-transform" />
                                        </Link>
                                    </motion.div>

                                    {/* BADGE ORGULLO LOCAL */}
                                    <span className="inline-block px-4 py-1.5 mb-6 text-sm font-black tracking-widest text-blue-700 uppercase bg-blue-100 rounded-full">
                                        Orgullo Local
                                    </span>
                                    
                                    {/* FRASE PRINCIPAL */}
                                    <h1 className="text-6xl md:text-7xl font-black tracking-tighter text-gray-900 leading-[0.95] mb-6">
                                        <span className="text-blue-600 block mb-2">Formosa</span>
                                        <span className="text-4xl md:text-6xl text-gray-800">en un solo lugar.</span>
                                    </h1>
                                    
                                    {/* PÁRRAFO DESCRIPTIVO */}
                                    <p className="text-xl md:text-2xl text-gray-600 font-medium leading-relaxed max-w-xl mb-10">
                                        Impulsamos el motor económico de nuestra provincia conectando tus servicios con toda la comunidad formoseña.
                                    </p>

                                    {/* LOS DOS BOTONES JUNTOS Y CENTRADOS */}
                                    <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center">
                                        <Link 
                                            href={route('register')} 
                                            className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-black text-lg shadow-2xl shadow-blue-200 hover:bg-blue-700 hover:-translate-y-1 transition-all text-center"
                                        >
                                            Registrar mi Empresa
                                        </Link>
                                        <a 
                                            href="#empresas" 
                                            className="bg-white/80 backdrop-blur-md text-gray-700 border border-gray-200 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white transition-all shadow-lg text-center"
                                        >
                                            Explorar Directorio
                                        </a>
                                    </div>
                                </motion.div>

                                {/* COLUMNA DERECHA: CARRUSEL (SIN MOVERSE) */}
                                <motion.div 
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.8, delay: 0.3 }}
                                    className="relative flex justify-center lg:justify-end"
                                >
                                    <div className="absolute -inset-10 bg-blue-500/5 rounded-[3rem] blur-3xl" />
                                    <ThreeDImageCarousel slides={slides} autoplay={true} delay={4} itemCount={3} />
                                </motion.div>
                            </div>
                        </div>
                    </header>

                    {/* SECCIÓN EMPRESAS DESTACADAS */}
                    <section id="empresas" className="py-24 bg-white/40 border-y border-white/20">
                        <div className="max-w-7xl mx-auto px-6">
                            <div className="text-center mb-16">
                                <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight">Potencia Formoseña</h2>
                                <div className="h-2 w-32 bg-blue-600 mx-auto mt-4 rounded-full shadow-lg shadow-blue-200"></div>
                            </div>

                            {listaEmpresas.length > 0 ? (
                                <EmpresaCard empresas={listaEmpresas} />
                            ) : (
                                <div className="h-[400px] flex items-center justify-center text-gray-400 font-bold italic">
                                    Cargando el ADN emprendedor de Formosa...
                                </div>
                            )}
                        </div>
                    </section>

                    <CategoriaGrid categorias={listaCategorias} />

                    <Footer />
                </div>
            </GradientBackground>
        </>
    );
}