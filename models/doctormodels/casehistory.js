const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema.Types;

const casehistorySchema = new mongoose.Schema(
  {
    doctorId: {
      type: ObjectId,
      ref: "doctors",
      required: true,
    },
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
    casehistory: {
      type: String,
    },
    datetime:{
        type: String,
    }
  },
  { timestamps: true }
);

const casehistoryModel = mongoose.model(
  "casehistory",
  casehistorySchema
);
module.exports = casehistoryModel;