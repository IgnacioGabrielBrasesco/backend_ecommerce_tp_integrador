import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Producto = sequelize.define('Producto', {
  nombre: { 
    type: DataTypes.STRING, 
    allowNull: false
  },
  descripcion: { 
    type: DataTypes.STRING, 
    allowNull: false
  },
  precio: { 
    type: DataTypes.INTEGER, 
    allowNull: false
  },
  stock: { 
    type: DataTypes.INTEGER, 
    allowNull: false 
  },
  marca: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  detalle: { 
    type: DataTypes.STRING, 
    allowNull: false
  }
  
});

export default Producto;