const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
module.exports = (sequelize, DataTypes) => {
  const SalaryAdvance = sequelize.define('SalaryAdvance', {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    employeeId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    amount: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM('pending', 'approved', 'rejected', 'repaid'),
      defaultValue: 'pending',
    },
    repaymentDate: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  }, {
    timestamps: true,
  });

  SalaryAdvance.associate = (models) => {
    SalaryAdvance.belongsTo(models.Employee, { foreignKey: 'employeeId' });
    models.Employee.hasMany(SalaryAdvance, { foreignKey: 'employeeId' });
  };

  return SalaryAdvance;
};
