const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema.Types;

const bankdetailsSchema = new mongoose.Schema(
  {
    doctorId: {
      type: ObjectId,
      ref: "doctors",
      required: true,
    },
    bankname: {
      type: String,
    },
    accontno: {
      type: Number,
    },
    accountholdername: {
      type: String,
    },
    bankcode: {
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

const bankdetailsModel = mongoose.model("bankdetails", bankdetailsSchema);
module.exports = bankdetailsModel;
