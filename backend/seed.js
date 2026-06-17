// Run with: npm run seed
// Creates the first admin account so you have a way to log in and create everyone else.
require('dotenv').config();
const bcrypt = require('bcryptjs');
const { sequelize, User } = require('./models');

(async () => {
  await sequelize.sync();
  const hashed = await bcrypt.hash('Admin@1234', 10);
  const [admin, created] = await User.findOrCreate({
    where: { email: 'admin@example.com' },
    defaults: {
      name: 'System Administrator Account', // must be 20-60 chars
      email: 'admin@example.com',
      password: hashed,
      address: 'Head Office, Pune',
      role: 'admin',
    },
  });
  console.log(created ? 'Admin created:' : 'Admin already exists:', 'admin@example.com / Admin@1234');
  process.exit();
})();
