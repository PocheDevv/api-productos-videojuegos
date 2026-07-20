const express  = require('express');
const { ObjectId } = require('mongodb');
const { getDB }    = require('../config/db');

const router = express.Router();
const COLECCION = 'productos';

// ─────────────────────────────────────────────
// POST /productos  →  Crear un nuevo producto
// ─────────────────────────────────────────────
router.post('/', async (req, res) => {
    try {
        const { nombre, precio, stock, categoria } = req.body;

        // Validación básica de campos
        if (!nombre || precio === undefined || stock === undefined || !categoria) {
            return res.status(400).json({
                estatus: 400,
                mensaje: 'Todos los campos son obligatorios: nombre, precio, stock, categoria.'
            });
        }

        if (Number.isNaN(Number(precio)) || Number.isNaN(Number(stock))) {
            return res.status(400).json({
                estatus: 400,
                mensaje: 'precio y stock deben ser numéricos.'
            });
        }

        const nuevoProducto = {
            nombre,
            precio: Number(precio),
            stock:  Number(stock),
            categoria
        };

        const db         = getDB();
        const coleccion  = db.collection(COLECCION);
        const resultado  = await coleccion.insertOne(nuevoProducto);  // insertOne()

        return res.status(201).json({
            estatus:  201,
            mensaje:  'Producto registrado correctamente.',
            id:       resultado.insertedId,
            producto: nuevoProducto
        });

    } catch (error) {
        return res.status(500).json({ estatus: 500, mensaje: 'Error al crear el producto.', error: error.message });
    }
});

// ─────────────────────────────────────────────
// GET /productos  →  Listar todos los productos
// ─────────────────────────────────────────────
router.get('/', async (req, res) => {
    try {
        const db        = getDB();
        const coleccion = db.collection(COLECCION);
        const productos = await coleccion.find({}).toArray();  // find()

        return res.status(200).json({
            metadata: {
                estatus:  200,
                cantidad: productos.length,
                url:      'http://localhost:3000/productos'
            },
            results: productos
        });

    } catch (error) {
        return res.status(500).json({ estatus: 500, mensaje: 'Error al listar los productos.', error: error.message });
    }
});

// ─────────────────────────────────────────────
// GET /productos/:id  →  Detalle de un producto
// ─────────────────────────────────────────────
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        // Validar que el id tenga formato válido de ObjectId
        if (!ObjectId.isValid(id)) {
            return res.status(400).json({ estatus: 400, mensaje: 'El ID proporcionado no es válido.' });
        }

        const db        = getDB();
        const coleccion = db.collection(COLECCION);
        const producto  = await coleccion.findOne({ _id: new ObjectId(id) });  // findOne()

        if (!producto) {
            return res.status(404).json({ estatus: 404, mensaje: 'Producto no encontrado.' });
        }

        return res.status(200).json({
            estatus:  200,
            producto
        });

    } catch (error) {
        return res.status(500).json({ estatus: 500, mensaje: 'Error al obtener el producto.', error: error.message });
    }
});

// ─────────────────────────────────────────────
// PUT /productos/:id  →  Actualizar un producto
// ─────────────────────────────────────────────
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({ estatus: 400, mensaje: 'El ID proporcionado no es válido.' });
        }

        const { nombre, precio, stock, categoria } = req.body;

        if (!nombre || precio === undefined || stock === undefined || !categoria) {
            return res.status(400).json({
                estatus: 400,
                mensaje: 'Todos los campos son obligatorios: nombre, precio, stock, categoria.'
            });
        }

        if (Number.isNaN(Number(precio)) || Number.isNaN(Number(stock))) {
            return res.status(400).json({
                estatus: 400,
                mensaje: 'precio y stock deben ser numéricos.'
            });
        }

        const productoActualizado = {
            nombre,
            precio: Number(precio),
            stock:  Number(stock),
            categoria
        };

        const db        = getDB();
        const coleccion = db.collection(COLECCION);
        const resultado = await coleccion.updateOne(
            { _id: new ObjectId(id) },
            { $set: productoActualizado }
        );

        if (resultado.matchedCount === 0) {
            return res.status(404).json({ estatus: 404, mensaje: 'Producto no encontrado.' });
        }

        return res.status(200).json({
            estatus:  200,
            mensaje:  'Producto actualizado correctamente.',
            producto: productoActualizado
        });

    } catch (error) {
        return res.status(500).json({ estatus: 500, mensaje: 'Error al actualizar el producto.', error: error.message });
    }
});

// ─────────────────────────────────────────────
// DELETE /productos/:id  →  Eliminar un producto
// ─────────────────────────────────────────────
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({ estatus: 400, mensaje: 'El ID proporcionado no es válido.' });
        }

        const db        = getDB();
        const coleccion = db.collection(COLECCION);
        const resultado = await coleccion.deleteOne({ _id: new ObjectId(id) });

        if (resultado.deletedCount === 0) {
            return res.status(404).json({ estatus: 404, mensaje: 'Producto no encontrado.' });
        }

        return res.status(200).json({ estatus: 200, mensaje: 'Producto eliminado correctamente.' });

    } catch (error) {
        return res.status(500).json({ estatus: 500, mensaje: 'Error al eliminar el producto.', error: error.message });
    }
});

module.exports = router;
