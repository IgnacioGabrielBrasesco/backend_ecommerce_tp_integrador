import { Router } from 'express';
import Compra from '../models/Compra.js';
import ProductoPorCompra from '../models/ProductoPorCompra.js';
import Producto from '../models/Producto.js';

const router = Router();

// Crear compra
router.post('/', async (req, res) => {
  try {
    const compra = await Compra.create(req.body);
    res.status(201).json(compra);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Listar todas las compras
router.get('/', async (req, res) => {
  try {
    const compras = await Compra.findAll({
      include: [{ model: Producto, through: { attributes: ['cantidad', 'precioUnitario'] } }]
    });
    res.json(compras);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Obtener compra por ID
router.get('/:id', async (req, res) => {
  try {
    const compra = await Compra.findByPk(req.params.id, {
      include: [{ model: Producto, through: { attributes: ['cantidad', 'precioUnitario'] } }]
    });
    if (!compra) return res.status(404).json({ error: 'Compra no encontrada' });
    res.json(compra);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Actualizar compra
router.put('/:id', async (req, res) => {
  try {
    const compra = await Compra.findByPk(req.params.id);
    if (!compra) return res.status(404).json({ error: 'Compra no encontrada' });
    await compra.update(req.body);
    res.json(compra);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Eliminar compra
router.delete('/:id', async (req, res) => {
  try {
    const compra = await Compra.findByPk(req.params.id);
    if (!compra) return res.status(404).json({ error: 'Compra no encontrada' });
    await compra.destroy();
    res.json({ message: 'Compra eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Agregar producto a una compra
router.post('/:id/productos', async (req, res) => {
  try {
    const { productoId, cantidad, precioUnitario } = req.body;
    const compraId = req.params.id;

    const compra = await Compra.findByPk(compraId);
    if (!compra) return res.status(404).json({ error: 'Compra no encontrada' });

    const productoPorCompra = await ProductoPorCompra.create({
      compraId,
      productoId,
      cantidad,
      precioUnitario
    });

    res.status(201).json(productoPorCompra);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

export default router;