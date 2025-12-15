const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema.Types;

const doctorscontactSchema = new mongoose.Schema(
  {
    doctorId: {
      type: ObjectId,
      ref: "doctors",
      required: true,
    },
    name: {
      type: String,
    },
    email: {
      type: String,
    },
    message: {
      type: String,
    },
    team: {
      type: String,
    },
    status: {
      type: String,
      default: "notassigned",
      enum: ["notassigned", "assigned"],
    },
  },
  { timestamps: true }
);

const doctorscontactModel = mongoose.model(
  "doctorscontact",
  doctorscontactSchema
);
module.exports = doctorscontactModel;
