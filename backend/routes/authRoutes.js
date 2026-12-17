const express = require("express");

const authController = require("../controllers/authController");

const { protect } = require("../middleware/authMiddleware");

const validate = require("../middleware/validateMiddleware");
const { loginSchema } = require("../validators/authValidator");

const router = express.Router();

router.post("/login", validate(loginSchema), authController.login);

router.get("/me", protect, authController.getMe);
router.post("/logout", protect, authController.logout);

module.exports = router;
