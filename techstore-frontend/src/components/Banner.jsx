import React from 'react';

export default function Banner() {
    return (
        <div className="banner">
        <div className="banner-content">
            <h1>Bienvenido a TechStore</h1>
            <p>Encuentra los mejores componentes, periféricos y accesorios para armar tu setup definitivo.</p>
            
            <a href="#ofertas" className="btn-banner">
            Ver Ofertas
            </a>
        </div>
        </div>
    );
}