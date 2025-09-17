// src/models/DeductionRule.js
const { DataTypes } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  const DeductionRule = sequelize.define('DeductionRule', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false }, // e.g. 'RSSB Employee'
    type: { type: DataTypes.STRING, allowNull: false }, // 'percentage' | 'fixed'
    amount: { type: DataTypes.DECIMAL(10,2), allowNull: true }, // for fixed
    percentage: { type: DataTypes.DECIMAL(5,2), allowNull: true }, // for percentage e.g. 5.5
    applyTo: { type: DataTypes.STRING, allowNull: false, defaultValue: 'gross' }, // gross, net, benefits
    effectiveFrom: { type: DataTypes.DATEONLY, allowNull: false },
    effectiveTo: { type: DataTypes.DATEONLY, allowNull: true },
    active: { type: DataTypes.BOOLEAN, defaultValue: true }
  }, { tableName: 'deduction_rules' });

  return DeductionRule;
};
