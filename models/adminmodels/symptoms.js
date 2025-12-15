const mongoose = require("mongoose");

const symptomsSchema = new mongoose.Schema(
  {
    category: {
      type: String,
      required: true,
    },
    subcategory: {
      type: String,
      required: true,
    },
    specialization: {
      type: String,
      required: true,
    },
    consultationmode: {
      type: String,
      required: true,
    },
    symptoms: {
      type: String,
      required: true,
    },
    status: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

const symptomsModel = mongoose.model("symptoms", symptomsSchema);
module.exports = symptomsModel;
