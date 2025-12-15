const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema.Types;

const patientwalletSchema = new mongoose.Schema(
  {
    patientId:{
        type: ObjectId,
        ref: "patients",
        required: true,
    },
    amount:{
        type: String,
        required: true,
    },            
  },
  { timestamps: true }
);

const patientwalletModel = mongoose.model("patientwallet", patientwalletSchema);
module.exports = patientwalletModel;