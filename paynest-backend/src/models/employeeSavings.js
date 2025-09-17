module.exports = (sequelize, DataTypes) => {
  const EmployeeSavings = sequelize.define('EmployeeSavings', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    employeeId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    amount: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    month: { type: DataTypes.STRING, allowNull: false }, // e.g. "2025-09"
    status: { type: DataTypes.ENUM('Active', 'Withdrawn'), defaultValue: 'Active' },
  }, {
    timestamps: true,
  });

  return EmployeeSavings;
};
