// src/models/ComplianceReport.js
const { DataTypes } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  const ComplianceReport = sequelize.define('ComplianceReport', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    reportType: { type: DataTypes.STRING, allowNull: false }, // 'rra_payroll', 'rssb_monthly'
    period: { type: DataTypes.STRING, allowNull: false }, // '2025-09'
    generatedBy: { type: DataTypes.INTEGER, allowNull: false },
    data: { type: DataTypes.JSONB, allowNull: false },
    metadata: { type: DataTypes.JSONB },
    s3Key: { type: DataTypes.STRING } // optional
  }, { tableName: 'compliance_reports', timestamps: true });

  return ComplianceReport;
};
