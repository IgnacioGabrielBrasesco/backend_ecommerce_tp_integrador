import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Administrador = sequelize.define('Administrador', {
  nombre: { 
    type: DataTypes.STRING, 
    allowNull: false },
  apellido: { 
    type: DataTypes.STRING, 
    allowNull: false },
  email: { 
    type: DataTypes.STRING, 
    allowNull: false, unique: true },
  contraseña: { 
    type: DataTypes.STRING, 
    allowNull: false }
});

export default Administrador;