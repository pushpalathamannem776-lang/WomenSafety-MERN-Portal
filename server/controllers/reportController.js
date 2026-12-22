
const Report = require("../models/Report");

// User - Create a report
const createReport = async (req, res) => {
    try {
        const { title, description, category } = req.body;

        if (!title || !description || !category) {
            return res.status(400).json({
                message: "Please fill all required fields"
            });
        }

        const report = await Report.create({
            user: req.user._id,
            title,
            description,
            category
        });

        res.status(201).json({
            message: "Report submitted successfully",
            report
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// User - Get own reports
const getMyReports = async (req, res) => {
    try {
        const reports = await Report.find({
            user: req.user._id
        }).sort({ createdAt: -1 });

        res.status(200).json(reports);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Admin - Get all reports
const getAllReports = async (req, res) => {
    try {
        const reports = await Report.find()
            .populate("user", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json(reports);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Admin - Update report status
const updateReportStatus = async (req, res) => {
    try {
        const { status } = req.body;

        const allowedStatuses = [
            "Pending",
            "In Progress",
            "Resolved"
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid report status"
            });
        }

        const report = await Report.findById(req.params.id);

        if (!report) {
            return res.status(404).json({
                message: "Report not found"
            });
        }

        report.status = status;
        await report.save();

        res.status(200).json({
            message: "Report status updated successfully",
            report
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Admin - Delete report
const deleteReport = async (req, res) => {
    try {
        const report = await Report.findByIdAndDelete(
            req.params.id
        );

        if (!report) {
            return res.status(404).json({
                message: "Report not found"
            });
        }

        res.status(200).json({
            message: "Report deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    createReport,
    getMyReports,
    getAllReports,
    updateReportStatus,
    deleteReport
};

