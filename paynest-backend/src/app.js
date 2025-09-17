// src/app.js

const express = require('express');
const cors = require('cors');
const app = express();
const { connectDB } = require('./config/db');
const requestLogger = require('./middlewares/requestLogger');
const errorHandler = require('./utils/errorHandler');
const { sequelize, ...models } = require('./models'); // Ensures models and associations are loaded

// Connect to DB
connectDB();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(requestLogger); // Add request logger

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/employees', require('./routes/employeeRoutes'));
app.use('/api/admin', require('./routes/admin.routes'));
app.use('/api/salary-advance', require('./routes/salaryAdvance'));
app.use('/api/advances', require('./routes/salaryAdvance')); // Note: duplicate, but keeping for now
app.use('/api/savings', require('./routes/employeeSavings.routes'));

// Test Route
app.get('/', (req, res) => {
  res.send('🚀 Paynest API is running...');
});

// Error handling middleware (must be last)
app.use(errorHandler);

// Database sync function (to be called from server.js)
const syncDatabase = async () => {
  try {
    // Sync all models at once
    if (!sequelize) {
      throw new Error('Sequelize instance is undefined');
    }
    await sequelize.sync({ alter: true });
    console.log('✅ Database synced');
    const runSeeders = require('./seeders');
    await runSeeders(); // Run seeders here
  } catch (error) {
    console.error('❌ Database sync failed:', error);
    process.exit(1);
  }
};

module.exports = { app, syncDatabase };
