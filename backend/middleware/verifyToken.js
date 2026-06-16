// middleware/verifyToken.js
const { auth } = require("../config/db");

module.exports = async (req, res, next) => {
  const token = req.headers.authorization?.split("Bearer ")[1];
  if (!token) return res.status(401).json({ error: "No token" });

  try {
    req.user = await auth.verifyIdToken(token);
    next();
  } catch (err) {
    console.error("TOKEN VERIFY ERROR:", err.message);
    res.status(401).json({ error: "Invalid or expired token" });
  }
};