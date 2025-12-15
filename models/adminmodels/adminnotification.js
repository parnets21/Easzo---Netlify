const mongoose = require("mongoose");
// const { ObjectId } = mongoose.Schema.Types;

const adminnotificationSchema = new mongoose.Schema(
  {
    // doctorId: {
    //   type: ObjectId,
    //   ref: "doctors",
    // },
    // patientId: {
    //   type: ObjectId,
    //   ref: "patients",
    // },
    notification: {
      type: String,
    },
    // type: {
    //   type: String,
    // },
    status: {
      type: String,
      default: "unseen",
      enum: ["unseen", "seen"],
    },
  },
  { timestamps: true }
);

const adminnotificationModel = mongoose.model("adminnotifications", adminnotificationSchema);
module.exports = adminnotificationModel;
