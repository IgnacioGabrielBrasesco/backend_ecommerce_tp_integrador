import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Compra = sequelize.define('Compra', {
  fecha: {
    type: DataTypes.DATE,      
    allowNull: false
  },
  total: {
    type: DataTypes.FLOAT,     
    allowNull: false
  },
  medioPago: {
    type: DataTypes.STRING,    
    allowNull: false
  },
  estadoPago: {
    type: DataTypes.STRING,    
    allowNull: false
  },
  comprobanteUrl: {
    type: DataTypes.STRING,    
    allowNull: true
  },
  clienteId: {                 
    type: DataTypes.INTEGER,
    allowNull: false
  }
});

export default Compra;