// src/seeders/index.js
const logger = require('../utils/logger');

const seeders = [
  require('./202309050001-create-admin-user'),
  require('./202309050002-create-sample-employees')
];

module.exports = async () => {
  for (const seeder of seeders) {
    try {
      await seeder();
      logger.info(`✅ Seeder ${seeder.name} executed successfully`);
    } catch (err) {
      logger.error(`❌ Seeder ${seeder.name} failed: ${err.message}`);
    }
  }
};
