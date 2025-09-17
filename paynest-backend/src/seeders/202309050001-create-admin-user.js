// src/seeders/202309050001-create-admin-user.js
const bcrypt = require('bcrypt');
const { User } = require('../models');

module.exports = async () => {
  const passwordHash = await bcrypt.hash('Admin@123', 10);

  await User.findOrCreate({
    where: { email: 'admin@paynest.com' },
    defaults: {
      fullName: 'System Admin',
      email: 'admin@paynest.com',
      password: passwordHash,
      role: 'hr'
    }
  });
};
