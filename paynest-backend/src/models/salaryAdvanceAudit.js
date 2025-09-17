const { DataTypes } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  const SalaryAdvanceAudit = sequelize.define('SalaryAdvanceAudit', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    advanceId: { type: DataTypes.INTEGER, allowNull: false },
    action: {
      type: DataTypes.ENUM('approved', 'rejected'),
      allowNull: false,
    },
    notes: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    actedBy: { type: DataTypes.UUID, allowNull: false },
    actedAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    }
  });

  return SalaryAdvanceAudit;
};
