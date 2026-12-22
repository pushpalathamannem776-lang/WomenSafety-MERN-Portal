
const express = require("express");

const router = express.Router();

const {
  getResources,
  getResourceById,
  addResource,
  updateResource,
  deleteResource
} = require("../controllers/resourceController");

const {
  protect,
  adminOnly
} = require("../middleware/authMiddleware");

// Public routes
router.get("/", getResources);
router.get("/:id", getResourceById);

// Admin-only routes
router.post("/", protect, adminOnly, addResource);
router.put("/:id", protect, adminOnly, updateResource);
router.delete("/:id", protect, adminOnly, deleteResource);

module.exports = router;
