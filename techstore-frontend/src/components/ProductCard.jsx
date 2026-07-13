export default function ProductCard({ producto, onAddToCart }) {
    const formatoPrecio = new Intl.NumberFormat('es-CL', {
        style: 'currency',
        currency: 'CLP'
    }).format(producto.precio);

    return (
        <div className="product-card">
        <img src={producto.imagen} alt={producto.nombre} className="product-image" />
        <h4>{producto.nombre}</h4>
        <div className="stars">{"⭐".repeat(producto.valoracion)}</div>
        <p className="price">{formatoPrecio}</p>
        <button onClick={onAddToCart} className="btn-add-cart">
            Agregar al carrito
        </button>
        </div>
    );
}