// src/models/PayrollAudit.js
const { DataTypes } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  const PayrollAudit = sequelize.define('PayrollAudit', {
    id: { type: DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
    payrollId: { type: DataTypes.INTEGER, allowNull: false },
    step: { type: DataTypes.STRING, allowNull: false }, // e.g. 'tax_calc', 'rssb_calc'
    ruleId: { type: DataTypes.INTEGER, allowNull: true },
    description: { type: DataTypes.TEXT },
    input: { type: DataTypes.JSONB },
    output: { type: DataTypes.JSONB }
  }, { tableName: 'payroll_audits', timestamps: true });

  return PayrollAudit;
};
