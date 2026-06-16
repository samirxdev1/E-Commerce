// middleware/checkRole.js
const { admin } = require("../config/db");

module.exports = (role) => (req, res, next) => {
  if (req.user.role !== role) return res.status(403).json({ error: "Forbidden" });
  next();
};