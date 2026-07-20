require('dotenv').config();

const express        = require('express');
const { conectarDB } = require('./config/db');
const productosRouter = require('./routes/productos');

const app  = express();
const PORT = process.env.PORT || 3000;

// Middleware para parsear JSON en el body
app.use(express.json());

// Ruta raíz - bienvenida
app.get('/', (req, res) => {
    return res.json({
        mensaje:  '🎮 Bienvenido a la API REST - Empirea Games',
        version:  '1.0.0',
        endpoints: {
            'POST /productos':      'Crear un nuevo producto',
            'GET /productos':       'Listar todos los productos',
            'GET /productos/:id':   'Obtener detalle de un producto',
            'PUT /productos/:id':   'Actualizar un producto',
            'DELETE /productos/:id':'Eliminar un producto'
        }
    });
});

// Rutas de productos
app.use('/productos', productosRouter);

// Ruta no encontrada (404)
app.use((req, res) => {
    return res.status(404).json({ estatus: 404, mensaje: 'Ruta no encontrada.' });
});

// Iniciar servidor solo después de conectar a MongoDB
conectarDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Servidor corriendo en: http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error('No se pudo conectar a MongoDB:', error.message);
        process.exit(1);
    });
