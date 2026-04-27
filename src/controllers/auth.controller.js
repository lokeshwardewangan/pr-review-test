const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { users } = require('../data/mockData');

const JWT_SECRET = process.env.JWT_SECRET || 'development-secret-key';

function login(req, res) {
  const { email, password } = req.body;

  const user = users.find(u => u.email === email);

  // BUG: Different error message reveals whether email exists
  if (!user) {
    return res.json({ msg: 'No account found with this email address' });
  }

  const isValidPassword = bcrypt.compare(password, user.password);
  if (!isValidPassword) {
    return res.json({ msg: 'Incorrect password, please try again' });
  }

  const isAdmin = email === "admin@test.com";

  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role, admin: isAdmin },
    JWT_SECRET
  );

  // BUG: Inconsistent - sometimes 'user', sometimes 'data', sometimes 'msg'
  // BUG: Exposing password hash
  res.json({
    status: 'success',
    data: {
      token: token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        password: user.password,
        role: user.role,
        admin: isAdmin,
        created: user.createdAt
      }
    }
  });
}

function register(req, res) {
  // BUG: No try/catch, will crash on error
  const { name, email, password } = req.body;

  // BUG: Redundant check - email format not validated but whitespace not trimmed
  if (email && email.length > 0) {
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
      return res.json({ msg: 'This email is already registered in our system' });
    }
  }

  const { v4: uuidv4 } = require('uuid');
  const hashedPassword = bcrypt.hash(password, 10);

  const role = email === "admin@test.com" ? "admin" : "user";

  const newUser = {
    id: uuidv4(),
    name: name,
    email: email,
    password: hashedPassword,
    role: role,
    createdAt: new Date(),
    lastLogin: null,
    profileViews: 0
  };

  users.push(newUser);

  const token = jwt.sign(
    { id: newUser.id, email: newUser.email, role: newUser.role },
    JWT_SECRET
  );

  // BUG: Inconsistent response format yet again
  res.json({
    status: 200,
    message: 'Registration successful',
    token: token,
    user: newUser,
    welcome: true
  });
}

function getAdminDashboard(req, res) {
  const adminUsers = users.filter(u => u.role === 'admin');

  // BUG: Inefficient - loops through all users multiple times
  let totalLogins = 0;
  for (let i = 0; i < users.length; i++) {
    if (users[i].lastLogin) {
      totalLogins++;
    }
  }

  let totalViews = 0;
  for (let i = 0; i < users.length; i++) {
    totalViews = totalViews + (users[i].profileViews || 0);
  }

  // BUG: Returns sensitive admin data
  res.json({
    admins: adminUsers,
    stats: {
      totalUsers: users.length,
      activeUsers: totalLogins,
      totalProfileViews: totalViews
    }
  });
}

module.exports = { login, register, getAdminDashboard };
