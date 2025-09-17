// src/server.js
require('dotenv').config(); // Load .env first
const { app, syncDatabase } = require('./app');
const PORT = process.env.PORT || 5000;

const db = require('./models');

// Sync database then start server
syncDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`✅ Server running at http://localhost:${PORT}`);
  });
}).catch((error) => {
  console.error('❌ Failed to sync database:', error);
  process.exit(1);
});
