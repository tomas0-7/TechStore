import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Banner from './components/Banner';
import Sidebar from './components/Sidebar';
import ProductList from './components/ProductList';
import Footer from './components/Footer';
import './assets/css/styles.css';

function App() {
  const [productos, setProductos] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    fetch('http://localhost:5000/api/productos')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setProductos(data);
        } else {
          console.error("Error desde el servidor:", data);
          setProductos([]); 
        }
      })
      .catch(err => {
        console.error("Error de conexión:", err);
        setProductos([]); 
      });
  }, []);

  const handleAddToCart = () => {
    setCartCount(prev => prev + 1);
  };

  
  const productosFiltrados = productos.filter(prod =>
    prod && prod.nombre && prod.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  
  const productosOferta = productosFiltrados.filter(prod => prod.oferta);
  const productosNormales = productosFiltrados.filter(prod => !prod.oferta);

  return (
    <div className="app-container">
      <Navbar busqueda={busqueda} setBusqueda={setBusqueda} cartCount={cartCount} />
      
      <main>
        <section id="inicio" style={{ scrollMarginTop: '80px' }}>
          <Banner />
        </section>

        <div className="main-content">
          <Sidebar />
          
          <div style={{ width: '100%' }}>
            

            {productosOferta.length > 0 && (
              <section id="ofertas" style={{ scrollMarginTop: '100px', marginBottom: '50px' }}>
                <h2 style={{ marginBottom: '20px', color: '#ff4757', borderBottom: '2px solid #ff4757', paddingBottom: '10px' }}>
                  🔥 Ofertas Especiales
                </h2>
                <ProductList productos={productosOferta} onAddToCart={handleAddToCart} />
              </section>
            )}


            <section id="productos" style={{ scrollMarginTop: '100px' }}>
              <h2 style={{ marginBottom: '20px', color: '#333', borderBottom: '2px solid #333', paddingBottom: '10px' }}>
                📦 Catálogo Completo
              </h2>
              <ProductList productos={productosNormales} onAddToCart={handleAddToCart} />
            </section>

          </div>
        </div>
      </main>

      <footer id="contacto" style={{ scrollMarginTop: '80px' }}>
        <Footer />
      </footer>
    </div>
  );
}

export default App;