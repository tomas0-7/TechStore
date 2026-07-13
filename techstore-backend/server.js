const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const fs = require('fs');

const app = express();
app.use(cors());
app.use(express.json());


mongoose.connect('mongodb://127.0.0.1:27017/techstore_db')
.then(() => {
    console.log('✅ Conectado a MongoDB correctamente');
    cargarDatosDesdeJSON();
}).catch((error) => {
    console.error('❌ Error conectando a MongoDB:', error);
});


const productoSchema = new mongoose.Schema({
    id: Number,
    nombre: String,
    precio: Number,
    precioOferta: Number, 
    oferta: Boolean,      
    imagen: String,
    valoracion: Number
});

const Producto = mongoose.model('Producto', productoSchema);

const cargarDatosDesdeJSON = async () => {
    try {
        const totalProductos = await Producto.countDocuments();
        if (totalProductos === 0) {
            console.log('⏳ Base de datos vacía. Leyendo productos.json...');
            const datosCrudos = fs.readFileSync('./productos.json', 'utf-8');
            const listaProductos = JSON.parse(datosCrudos);
            await Producto.insertMany(listaProductos);
            console.log('✅ Catálogo inicializado con éxito');
        } else {
            console.log(`ℹ️ La BD ya tiene ${totalProductos} productos guardados.`);
        }
    } catch (error) {
        console.error('❌ Error al procesar el JSON inicial:', error);
    }
};

app.get('/api/productos', async (req, res) => {
    try {
        const productos = await Producto.find();
        res.status(200).json(productos);
    } catch (error) {
        console.error("❌ ERROR DETALLADO EN EL BACKEND:", error);
        res.status(500).json({ 
            error: 'Error al obtener el catálogo de la base de datos',
            detalle_tecnico: error.message
        });
    }
});

const PUERTO = 5000;
app.listen(PUERTO, () => {
    console.log(`🚀 Servidor backend escuchando en http://localhost:${PUERTO}`);
});