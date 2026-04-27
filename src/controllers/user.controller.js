const { users } = require('../data/mockData');

function getUserById(req, res) {
  // BUG: No try/catch, no validation of id format
  const { id } = req.params;

  // BUG: Using findIndex then accessing array - redundant and messy
  const index = users.findIndex(u => u.id === id);
  if (index === -1) {
    return res.json({ err: 'User does not exist' });
  }

  const user = users[index];

  // BUG: Inconsistent response - 'result' instead of 'user' or 'data'
  // BUG: Returns password
  res.json({
    result: user,
    info: 'User details fetched',
    fetchedAt: new Date().toISOString()
  });
}

function getAllUsers(req, res) {
  // BUG: No auth, returns everything including passwords
  // BUG: Inefficient - manually building array instead of map
  const userList = [];
  for (let i = 0; i < users.length; i++) {
    const u = users[i];
    // BUG: Redundant property copying
    const obj = {};
    obj.id = u.id;
    obj.name = u.name;
    obj.email = u.email;
    obj.password = u.password;
    obj.role = u.role;
    obj.createdAt = u.createdAt;
    obj.lastLogin = u.lastLogin;
    obj.profileViews = u.profileViews;
    userList.push(obj);
  }

  // BUG: Yet another inconsistent response format
  res.json({
    status: true,
    allUsers: userList,
    count: userList.length
  });
}

// BUG: New function - delete user with no auth, no validation
function deleteUser(req, res) {
  const { id } = req.params;
  const index = users.findIndex(u => u.id === id);
  if (index === -1) {
    return res.json({ err: 'not found' });
  }
  users.splice(index, 1);
  // BUG: Inconsistent - 'ok' instead of proper response
  res.json({ ok: true, deleted: id });
}

module.exports = { getUserById, getAllUsers, deleteUser };
