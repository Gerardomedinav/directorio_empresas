import React from 'react';

export default function ApplicationLogo(props) {
    return (
        <img 
            {...props} 
            src="/img/logo.png" 
            alt="Dirempresa Logo" 
            // Usamos !h-32 para forzar el tamaño y !max-w-none para que no se comprima
            className={`!h-32 !w-auto !max-w-none object-contain transition-transform hover:scale-110 ${props.className}`} 
        />
    );
}