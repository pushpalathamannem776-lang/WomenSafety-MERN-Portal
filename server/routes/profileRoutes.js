
const express = require("express");
const router = express.Router();

const {
  updateProfile,
  changePassword
} = require("../controllers/profileController");

const { protect } = require("../middleware/authMiddleware");

// Get and update profile
router.put("/", protect, updateProfile);

// Change password
router.put("/change-password", protect, changePassword);

module.exports = router;
