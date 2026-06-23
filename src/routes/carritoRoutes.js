// carritoRoutes.js
import { Router } from 'express';
import Carrito from '../models/Carrito.js';
import ProductoPorCarrito from '../models/ProductoPorCarrito.js';
import Producto from '../models/Producto.js';

const router = Router();

// Crear carrito (asociado a un cliente)
router.post('/', async (req, res) => {
  try {
    const carrito = await Carrito.create(req.body); // req.body debe incluir clienteId
    res.status(201).json(carrito);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Listar todos los carritos
router.get('/', async (req, res) => {
  try {
    const carritos = await Carrito.findAll({
      include: [{ model: Producto, through: { attributes: ['cantidad'] } }]
    });
    res.json(carritos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Obtener carrito por ID
router.get('/:id', async (req, res) => {
  try {
    const carrito = await Carrito.findByPk(req.params.id, {
      include: [{ model: Producto, through: { attributes: ['cantidad'] } }]
    });
    if (!carrito) return res.status(404).json({ error: 'Carrito no encontrado' });
    res.json(carrito);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Actualizar carrito (ej. cambiar clienteId)
router.put('/:id', async (req, res) => {
  try {
    const carrito = await Carrito.findByPk(req.params.id);
    if (!carrito) return res.status(404).json({ error: 'Carrito no encontrado' });
    await carrito.update(req.body);
    res.json(carrito);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Eliminar carrito
router.delete('/:id', async (req, res) => {
  try {
    const carrito = await Carrito.findByPk(req.params.id);
    if (!carrito) return res.status(404).json({ error: 'Carrito no encontrado' });
    await carrito.destroy();
    res.json({ message: 'Carrito eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Agregar producto al carrito
router.post('/:id/productos', async (req, res) => {
  try {
    const { productoId, cantidad } = req.body;
    const carritoId = req.params.id;

    const carrito = await Carrito.findByPk(carritoId);
    if (!carrito) return res.status(404).json({ error: 'Carrito no encontrado' });

    const productoPorCarrito = await ProductoPorCarrito.create({
      carritoId,
      productoId,
      cantidad
    });

    res.status(201).json(productoPorCarrito);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Eliminar producto del carrito
router.delete('/:id/productos/:productoId', async (req, res) => {
  try {
    const { id, productoId } = req.params;
    const registro = await ProductoPorCarrito.findOne({
      where: { carritoId: id, productoId }
    });
    if (!registro) return res.status(404).json({ error: 'Producto no encontrado en el carrito' });

    await registro.destroy();
    res.json({ message: 'Producto eliminado del carrito' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;