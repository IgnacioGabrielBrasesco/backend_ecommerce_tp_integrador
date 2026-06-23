import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const ProductoPorCarrito = sequelize.define('ProductoPorCarrito', {
  cantidad: { 
    type: DataTypes.INTEGER, 
    allowNull: false
  }  
});

export default ProductoPorCarrito;