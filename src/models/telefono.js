import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Telefono = sequelize.define('Telefono', {
  numero: { 
    type: DataTypes.INTEGER, 
    allowNull: false
  },
  tipo: { 
    type: DataTypes.STRING, 
    allowNull: false
  }
  
});

export default Telefono;