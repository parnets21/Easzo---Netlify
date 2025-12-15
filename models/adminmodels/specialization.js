const mongoose = require("mongoose");

const specializationSchema = new mongoose.Schema(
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
      type: Array,
      required: true,
    },
    img: {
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

const specializationModel = mongoose.model(
  "specializations",
  specializationSchema
);
module.exports = specializationModel;
