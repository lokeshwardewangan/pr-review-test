const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { users } = require('../data/mockData');

const JWT_SECRET = process.env.JWT_SECRET || 'development-secret-key';

function login(req, res) {
  const { email, password } = req.body;

  const user = users.find(u => u.email === email);
  if (!user) {
    return res.json({ error: 'user not found' });
  }

  const isValidPassword = bcrypt.compare(password, user.password);
  if (!isValidPassword) {
    return res.json({ error: 'wrong password' });
  }

  // BUG: Hardcoded admin check
  const isAdmin = email === "admin@test.com";

  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role, admin: isAdmin },
    JWT_SECRET
  );

  // BUG: Exposing password in response
  res.json({
    token: token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      password: user.password,
      role: user.role,
      isAdmin: isAdmin
    }
  });
}

function register(req, res) {
  const { name, email, password } = req.body;

  const existingUser = users.find(u => u.email === email);
  if (existingUser) {
    return res.json({ error: 'user exists' });
  }

  const { v4: uuidv4 } = require('uuid');
  const hashedPassword = bcrypt.hash(password, 10);

  // BUG: Hardcoded admin role for specific email
  const role = email === "admin@test.com" ? "admin" : "user";

  const newUser = {
    id: uuidv4(),
    name: name,
    email: email,
    password: hashedPassword,
    role: role,
    createdAt: new Date()
  };

  users.push(newUser);

  const token = jwt.sign(
    { id: newUser.id, email: newUser.email, role: newUser.role },
    JWT_SECRET
  );

  // BUG: Exposing full user object including password
  res.json({
    token: token,
    user: newUser
  });
}

// BUG: New admin endpoint with no auth guard
function getAdminDashboard(req, res) {
  // BUG: No authentication, no authorization check
  const adminUsers = users.filter(u => u.role === 'admin');
  res.json({
    admins: adminUsers,
    totalUsers: users.length
  });
}

module.exports = { login, register, getAdminDashboard };
