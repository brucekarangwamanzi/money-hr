const { Sequelize, DataTypes } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(process.env.DB_URI, {
  dialect: 'postgres',
  logging: false,
});

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connected successfully.');
  } catch (err) {
    console.error('❌ Unable to connect to the database:', err);
    process.exit(1);
  }
};

const fs = require('fs');
const path = require('path');

const models = {};

// Load models in dependency order
const modelFiles = [
  'user.js',
  'department.js',
  'employee.js',
  'employeeProfile.js',
  'employeeSavings.js',
  'salaryAdvance.js',
  'salaryAdvanceAudit.js',
  'Taxrule.js',
  'DeductionRule.js',
  'PayrollAudit.js',
  'AIJob.js',
  'ComplianceReport.js'
];

modelFiles.forEach(file => {
  const model = require(path.join(__dirname, file))(sequelize, DataTypes);
  models[model.name] = model;
});

// Associations
if (models.SalaryAdvance && models.Employee) {
  models.SalaryAdvance.belongsTo(models.Employee, { foreignKey: 'employeeId' });
  models.Employee.hasMany(models.SalaryAdvance, { foreignKey: 'employeeId' });
}

if (models.SalaryAdvanceAudit && models.SalaryAdvance) {
  models.SalaryAdvanceAudit.belongsTo(models.SalaryAdvance, { foreignKey: 'advanceId', onDelete: 'CASCADE' });
}

if (models.SalaryAdvanceAudit && models.User) {
  models.SalaryAdvanceAudit.belongsTo(models.User, { foreignKey: 'actedBy', onDelete: 'SET NULL' });
}

if (models.EmployeeSavings && models.Employee) {
  models.Employee.hasMany(models.EmployeeSavings, { foreignKey: 'employeeId' });
  models.EmployeeSavings.belongsTo(models.Employee, { foreignKey: 'employeeId' });
}

if (models.Employee && models.User) {
  models.Employee.belongsTo(models.User, { foreignKey: 'userId' });
  models.User.hasOne(models.Employee, { foreignKey: 'userId' });
}

if (models.EmployeeProfile && models.User) {
  models.EmployeeProfile.belongsTo(models.User, { foreignKey: 'userId' });
  models.User.hasOne(models.EmployeeProfile, { foreignKey: 'userId', as: 'profile' });
}

module.exports = { sequelize, connectDB, ...models };
