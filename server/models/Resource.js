
const mongoose = require("mongoose");

const resourceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    category: {
      type: String,
      required: true
    },

    description: {
      type: String,
      required: true
    },

    fullDescription: {
      type: String,
      default: ""
    },

    eligibility: {
      type: String,
      default: ""
    },

    benefits: {
      type: [String],
      default: []
    },

    phone: {
      type: String,
      default: ""
    },

    link: {
      type: String,
      default: ""
    },

    icon: {
      type: String,
      default: "🌸"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Resource", resourceSchema);
