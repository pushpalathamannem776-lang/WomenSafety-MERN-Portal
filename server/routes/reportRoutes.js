

const express = require("express");

const router = express.Router();

const {
    createReport,
    getMyReports,
    getAllReports,
    updateReportStatus,
    deleteReport
} = require("../controllers/reportController");

const {
    protect,
    adminOnly
} = require("../middleware/authMiddleware");

// User - Submit a new report
router.post("/", protect, createReport);

// User - View their own reports
router.get("/my", protect, getMyReports);

// Admin - View all reports
router.get("/all", protect, adminOnly, getAllReports);

// Admin - Update report status
router.put("/:id/status", protect, adminOnly, updateReportStatus);

// Admin - Delete a report
router.delete("/:id", protect, adminOnly, deleteReport);

module.exports = router;
