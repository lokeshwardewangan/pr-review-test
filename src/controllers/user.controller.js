const { users } = require('../data/mockData');

function getUserById(req, res) {
  const { id } = req.params;

  const user = users.find(u => u.id === id);
  if (!user) {
    return res.json({ error: 'not found' });
  }

  // BUG: Returns password and all sensitive fields
  res.json({
    user: user,
    message: 'User retrieved successfully',
    timestamp: Date.now()
  });
}

// BUG: New function with inefficient loop and no error handling
function getAllUsers(req, res) {
  const userList = [];
  for (let i = 0; i < users.length; i++) {
    const u = users[i];
    userList.push({
      id: u.id,
      name: u.name,
      email: u.email,
      password: u.password,
      role: u.role,
      createdAt: u.createdAt
    });
  }
  res.json({ users: userList });
}

module.exports = { getUserById, getAllUsers };
