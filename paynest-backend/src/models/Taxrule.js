// src/models/TaxRule.js
const { DataTypes } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  const TaxRule = sequelize.define('TaxRule', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    country: { type: DataTypes.STRING, allowNull: false, defaultValue: 'RW' },
    name: { type: DataTypes.STRING, allowNull: false },
    // ruleType: e.g. 'progressive', 'flat', 'fixed'
    ruleType: { type: DataTypes.STRING, allowNull: false },
    // JSON payload containing brackets or parameters
    definition: { type: DataTypes.JSONB, allowNull: false },
    effectiveFrom: { type: DataTypes.DATEONLY, allowNull: false },
    effectiveTo: { type: DataTypes.DATEONLY, allowNull: true },
    notes: { type: DataTypes.TEXT }
  }, { tableName: 'tax_rules' });

  return TaxRule;
};
