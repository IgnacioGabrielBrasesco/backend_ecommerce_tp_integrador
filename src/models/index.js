import Cliente from "./cliente.js";
import Telefono from "./telefono.js";
import Domicilio from "./domicilio.js";
import Producto from "./producto.js";
import ProductoPorCarrito from "./productoPorCarrito.js";
import Carrito from "./carrito.js";
import Categoria from "./categoria.js";
import ImagenProducto from "./imagenProducto.js";
import Compra from "./compra.js";
import ProductoPorCompra from "./productoPorCompra.js";

Cliente.hasMany(Telefono, { foreignKey: 'clienteId' });
Telefono.belongsTo(Cliente, { foreignKey: 'clienteId' });

Cliente.hasMany(Domicilio, { foreignKey: 'clienteId' });
Domicilio.belongsTo(Cliente, { foreignKey: 'clienteId' });

Cliente.hasMany(Carrito, { foreignKey: 'clienteId' });
Carrito.belongsTo(Cliente, { foreignKey: 'clienteId' });

Carrito.belongsToMany(Producto, { through: ProductoPorCarrito, foreignKey: 'carritoId' });
Producto.belongsToMany(Carrito, { through: ProductoPorCarrito, foreignKey: 'productoId' });

Producto.hasMany(ImagenProducto, { foreignKey: 'productoId' });
ImagenProducto.belongsTo(Producto, { foreignKey: 'productoId' });

Categoria.hasMany(Producto, { foreignKey: 'categoriaId' });
Producto.belongsTo(Categoria, { foreignKey: 'categoriaId' });

Categoria.hasMany(Categoria, { as: 'Subcategorias', foreignKey: 'categoriaPadreId' });
Categoria.belongsTo(Categoria, { as: 'CategoriaPadre', foreignKey: 'categoriaPadreId' });

Cliente.hasMany(Compra, { foreignKey: 'clienteId' });
Compra.belongsTo(Cliente, { foreignKey: 'clienteId' });

Compra.belongsToMany(Producto, { through: ProductoPorCompra, foreignKey: 'compraId' });
Producto.belongsToMany(Compra, { through: ProductoPorCompra, foreignKey: 'productoId' });


export { Cliente, Telefono, Domicilio, Producto, ProductoPorCarrito, Carrito, Categoria, ImagenProducto, Compra, ProductoPorCompra };