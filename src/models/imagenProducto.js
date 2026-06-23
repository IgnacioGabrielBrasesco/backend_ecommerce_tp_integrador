import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const ImagenProducto = sequelize.define('ImagenProducto', {
  url: {
    type: DataTypes.STRING,
    allowNull: false
  },
  nombre: {
    type: DataTypes.STRING,
    allowNull: true
  },
  productoId: {   
    type: DataTypes.INTEGER,
    allowNull: false
  }
});

export default ImagenProducto;