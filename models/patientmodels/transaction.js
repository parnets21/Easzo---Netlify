const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema.Types;

const transactionSchema = new mongoose.Schema(
  {
    patientId: {
      type: ObjectId,
      ref: "patients",
      required: true,
    },
    consultationId: {
      type: ObjectId,
      ref: "consultations",
      required: true,
    },
    amount: {
      type: String,
      required: true,
    },
    patientname: {
      type: String,
      required: true,
    },
    patientnumber: {
      type: String,
      required: true,
    },
    patientemail: {
      type: String,
      required: true,
    },
    paymentId: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const transactionModel = mongoose.model("transaction", transactionSchema);
module.exports = transactionModel;
