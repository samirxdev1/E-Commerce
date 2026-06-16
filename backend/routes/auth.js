// routes/auth.js
const router = require("express").Router();
const ctrl = require("../controllers/authController");
const verifyToken = require("../middleware/verifyToken");

router.post("/register", ctrl.register);
router.post("/login", ctrl.login);
router.post("/refresh", ctrl.refresh);
router.post("/logout", ctrl.logout);
router.post("/forgot-password", ctrl.forgotPassword);
router.get("/me", verifyToken, ctrl.getMe);

module.exports = router;