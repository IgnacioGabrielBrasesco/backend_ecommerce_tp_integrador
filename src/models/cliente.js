import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Cliente = sequelize.define('Cliente', {
  nombre: { 
    type: DataTypes.STRING, 
    allowNull: false
  },
  apellido: { 
    type: DataTypes.STRING, 
    allowNull: false
  },
  dni: { 
    type: DataTypes.STRING, 
    allowNull: false
  },
  fechaNacimiento: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  email: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  contraseña: { 
    type: DataTypes.STRING, 
    allowNull: false
  }
  
});

export default Cliente;