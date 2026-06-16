// controllers/authController.js
const { admin, db } = require("../config/db");
const fbAuth = require("../services/firebaseAuthService");

const cookieOpts = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
};

// REGISTER
exports.register = async (req, res) => {
  const { email, password, name } = req.body;
  try {
    const { data } = await fbAuth.signUp(email, password);

    await db.collection("users").doc(data.localId).set({
      email, name, role: "user", createdAt: new Date(),
    });

    res.cookie("refreshToken", data.refreshToken, cookieOpts);
    res.json({
      message: "Registered successfully",
      idToken: data.idToken,
      uid: data.localId,
    });
  } catch (err) {
    console.error("REGISTER ERROR:", err.response?.data || err.message); // <-- ye line add karo
    res.status(400).json({ error: err.response?.data?.error?.message || "Signup failed" });
  }
};

// LOGIN
exports.login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const { data } = await fbAuth.signIn(email, password);
    const userDoc = await db.collection("users").doc(data.localId).get();

    res.cookie("refreshToken", data.refreshToken, cookieOpts);
    res.json({
      message: "Login successful",
      idToken: data.idToken,
      user: { uid: data.localId, ...userDoc.data() },
    });
  } catch (err) {
    res.status(401).json({ error: "Invalid email or password" });
  }
};

// REFRESH TOKEN (silent re-login)
exports.refresh = async (req, res) => {
  const refreshToken = req.cookies.refreshToken;
  if (!refreshToken) return res.status(401).json({ error: "No refresh token" });

  try {
    const { data } = await fbAuth.refreshToken(refreshToken);
    res.cookie("refreshToken", data.refresh_token, cookieOpts);
    res.json({ idToken: data.id_token, uid: data.user_id });
  } catch (err) {
    res.status(401).json({ error: "Session expired, login again" });
  }
};

// LOGOUT
exports.logout = async (req, res) => {
  res.clearCookie("refreshToken");
  res.json({ message: "Logged out" });
};

// FORGOT PASSWORD
exports.forgotPassword = async (req, res) => {
  try {
    await fbAuth.sendPasswordReset(req.body.email);
    res.json({ message: "Reset email sent" });
  } catch (err) {
    res.status(400).json({ error: "Could not send reset email" });
  }
};

// GET CURRENT USER (uses middleware-verified token)
exports.getMe = async (req, res) => {
  const doc = await db.collection("users").doc(req.user.uid).get();
  res.json({ uid: req.user.uid, ...doc.data() });
};