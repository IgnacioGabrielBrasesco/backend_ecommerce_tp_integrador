import { Router } from "express";
import clienteRoutes from "./clienteRoutes.js";
import administradorRoutes from './administradorRoutes.js';
import productoRoutes from './productoRoutes.js';
import categoriaRoutes from './categoriaRoutes.js';
import carritoRoutes from './carritoRoutes.js';
import compraRoutes from './compraRoutes.js';

const router = Router();
router.use("/api/clientes", clienteRoutes);
router.use('/api/administradores', administradorRoutes);
router.use('/api/productos', productoRoutes);
router.use('/api/categorias', categoriaRoutes);
router.use('/api/carritos', carritoRoutes);
router.use('/api/compras', compraRoutes);

export default router;