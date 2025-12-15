const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema.Types;

const feedetailsSchema = new mongoose.Schema(
  {
    doctorId: {
      type: ObjectId,
      ref: "doctors",
      required: true,
    },
     fees:{
      type: String, 
    },
    audiofee: {
      type: String,
    },
    videofee: {
      type: String,
    },
    chatfee: {
      type: String,
    },
    homefee: {
      type: String,
    },
    status: {
      type: String,
      default: "notapproved",
      enum: ["notapproved", "approved", "rejected"],
    },
  },
  { timestamps: true }
);

const feedetailsModel = mongoose.model("feedetails", feedetailsSchema);
module.exports = feedetailsModel;
