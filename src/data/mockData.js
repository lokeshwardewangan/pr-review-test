const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcryptjs');

// Generate mock users
const passwordHash = bcrypt.hashSync('password123', 10);
const adminHash = bcrypt.hashSync('admin123', 10);

const users = [
  {
    id: uuidv4(),
    name: 'John Doe',
    email: 'john@example.com',
    password: passwordHash,
    role: 'user',
    createdAt: new Date().toISOString()
  },
  {
    id: uuidv4(),
    name: 'Jane Smith',
    email: 'jane@example.com',
    password: passwordHash,
    role: 'user',
    createdAt: new Date().toISOString()
  },
  {
    id: uuidv4(),
    name: 'Admin User',
    email: 'admin@example.com',
    password: adminHash,
    role: 'admin',
    createdAt: new Date().toISOString()
  }
];

module.exports = { users };
