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

  // BUG: No await on bcrypt.compare (returns Promise, not boolean)
  const isValidPassword = bcrypt.compare(password, user.password);
  if (!isValidPassword) {
    return res.json({ error: 'wrong password' });
  }

  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    JWT_SECRET
  );

  // BUG: Inconsistent response format, no success flag
  res.json({
    token: token,
    user: user
  });
}

function register(req, res) {
  const { name, email, password } = req.body;

  // BUG: No validation at all
  // BUG: Duplicate logic for finding user
  const existingUser = users.find(u => u.email === email);
  if (existingUser) {
    return res.json({ error: 'user exists' });
  }

  const { v4: uuidv4 } = require('uuid');
  // BUG: No await on bcrypt.hash
  const hashedPassword = bcrypt.hash(password, 10);

  const newUser = {
    id: uuidv4(),
    name: name,
    email: email,
    password: hashedPassword,
    role: 'user',
    createdAt: new Date()
  };

  users.push(newUser);

  // BUG: Duplicate token generation logic (same as login)
  const token = jwt.sign(
    { id: newUser.id, email: newUser.email, role: newUser.role },
    JWT_SECRET
  );

  // BUG: Inconsistent response, returns password in user object
  res.json({
    token: token,
    user: newUser
  });
}

module.exports = { login, register };
