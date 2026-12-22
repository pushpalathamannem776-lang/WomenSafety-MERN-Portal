
const Resource = require("../models/Resource");

// GET ALL RESOURCES
const getResources = async (req, res) => {
  try {
    const resources = await Resource.find().sort({
      createdAt: -1
    });

    res.status(200).json(resources);

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch resources",
      error: error.message
    });
  }
};

// GET SINGLE RESOURCE
const getResourceById = async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id);

    if (!resource) {
      return res.status(404).json({
        message: "Resource not found"
      });
    }

    res.status(200).json(resource);

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch resource",
      error: error.message
    });
  }
};

// ADD RESOURCE (ADMIN ONLY)
const addResource = async (req, res) => {
  try {
    const {
      title,
      category,
      description,
      fullDescription,
      eligibility,
      benefits,
      phone,
      link,
      icon
    } = req.body;

    if (!title || !category || !description) {
      return res.status(400).json({
        message: "Title, category and description are required"
      });
    }

    const resource = await Resource.create({
      title,
      category,
      description,
      fullDescription,
      eligibility,
      benefits,
      phone,
      link,
      icon
    });

    res.status(201).json({
      message: "Resource added successfully",
      resource
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to add resource",
      error: error.message
    });
  }
};

// UPDATE RESOURCE (ADMIN ONLY)
const updateResource = async (req, res) => {
  try {
    const resource = await Resource.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!resource) {
      return res.status(404).json({
        message: "Resource not found"
      });
    }

    res.status(200).json({
      message: "Resource updated successfully",
      resource
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to update resource",
      error: error.message
    });
  }
};

// DELETE RESOURCE (ADMIN ONLY)
const deleteResource = async (req, res) => {
  try {
    const resource = await Resource.findByIdAndDelete(
      req.params.id
    );

    if (!resource) {
      return res.status(404).json({
        message: "Resource not found"
      });
    }

    res.status(200).json({
      message: "Resource deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to delete resource",
      error: error.message
    });
  }
};

module.exports = {
  getResources,
  getResourceById,
  addResource,
  updateResource,
  deleteResource
};
