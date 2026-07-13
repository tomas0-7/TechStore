import React from 'react';

export default function ProductList({ productos, onAddToCart }) {
    if (!productos || productos.length === 0) {
        return <div className="no-products">No se encontraron productos.</div>;
    }

    return (
        <div className="product-list">
        {productos.map((producto) => (
            <div key={producto.id} className="product-card">

            {producto.oferta && <span className="badge-oferta">¡OFERTA!</span>}
            
            <img 
                src={producto.imagen} 
                alt={producto.nombre}
                style={{ width: '100%', height: '200px', objectFit: 'contain' }}
                onError={(e) => {
                e.target.onerror = null; 
                e.target.src = `https://placehold.co/400x400/eeeeee/31343c?text=${encodeURIComponent(producto.nombre)}`;
                }}
            />
            <h3>{producto.nombre}</h3>
            <div className="rating">
                {"★".repeat(producto.valoracion)}
                {"☆".repeat(5 - (producto.valoracion || 0))}
            </div>
            

            <div className="price-container">
                {producto.oferta ? (
                <>
                    <p className="price-old">${producto.precio.toLocaleString('es-CL')}</p>
                    <p className="price-new">${producto.precioOferta.toLocaleString('es-CL')}</p>
                </>
                ) : (
                <p className="price">${producto.precio.toLocaleString('es-CL')}</p>
                )}
            </div>

            <button onClick={onAddToCart} className="btn-add-cart">Agregar al carrito</button>
            </div>
        ))}
        </div>
    );
}