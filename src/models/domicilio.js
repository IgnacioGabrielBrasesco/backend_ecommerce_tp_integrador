import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Domicilio = sequelize.define('Domicilio', {
  calle: { 
    type: DataTypes.STRING, 
    allowNull: false
  },
  numero: { 
    type: DataTypes.INTEGER, 
    allowNull: false
  },
  piso: { 
    type: DataTypes.INTEGER, 
    allowNull: true
  },
  departamento: { 
    type: DataTypes.STRING, 
    allowNull: true
  },
  barrio: { 
    type: DataTypes.STRING, 
    allowNull: true
  },
  localidad: { 
    type: DataTypes.STRING, 
    allowNull: false
  },
  ciudad: { 
    type: DataTypes.STRING, 
    allowNull: false
  },
  provincia: { 
    type: DataTypes.STRING, 
    allowNull: false
  },
  pais: { 
    type: DataTypes.STRING, 
    allowNull: false
  },
  codigopostal: { 
    type: DataTypes.INTEGER, 
    allowNull: true
  },
  tipo: { 
    type: DataTypes.STRING, 
    allowNull: true
  }
  
});

export default Domicilio;