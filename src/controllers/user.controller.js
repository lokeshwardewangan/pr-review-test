const { users } = require('../data/mockData');

function getUserById(req, res) {
  const { id } = req.params;

  const user = users.find(u => u.id === id);
  if (!user) {
    return res.json({ error: 'not found' });
  }

  // BUG: No authentication check, returns password
  // BUG: Inconsistent response format (no success flag)
  res.json({
    user: user
  });
}

module.exports = { getUserById };
