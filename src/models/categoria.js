import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Categoria = sequelize.define('Categoria', {
  nombre: {
    type: DataTypes.STRING,
    allowNull: false
  },
  descripcion: {
    type: DataTypes.STRING,
    allowNull: true
  },
  categoriaPadreId: {   // FK que apunta a otra categoría
    type: DataTypes.INTEGER,
    allowNull: true
  }
});

export default Categoria;