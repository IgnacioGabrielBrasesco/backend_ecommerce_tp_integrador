import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const ProductoPorCompra = sequelize.define('ProductoPorCompra', {
  cantidad: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  precioUnitario: {
    type: DataTypes.FLOAT,
    allowNull: false
  },
  compraId: {   // FK hacia Compra
    type: DataTypes.INTEGER,
    allowNull: false
  },
  productoId: { // FK hacia Producto
    type: DataTypes.INTEGER,
    allowNull: false
  }
});

export default ProductoPorCompra;