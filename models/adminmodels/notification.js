const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema.Types;

const notificationSchema = new mongoose.Schema(
  {
    doctorId: {
      type: ObjectId,
      ref: "doctors",
    },
    patientId: {
      type: ObjectId,
      ref: "patients",
    },
    notificationtext: {
      type: String,
    },
    type: {
      type: String,
    },
    status: {
      type: String,
      default: "unseen",
      enum: ["unseen", "seen"],
    },
  },
  { timestamps: true }
);

const notificationModel = mongoose.model("notifications", notificationSchema);
module.exports = notificationModel;
