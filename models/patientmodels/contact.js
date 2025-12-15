const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema.Types;

const patientcontactSchema = new mongoose.Schema(
  {
    patientId: {
      type: ObjectId,
      ref: "patients",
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

const patientcontactModel = mongoose.model(
  "patientcontact",
  patientcontactSchema
);
module.exports = patientcontactModel;
