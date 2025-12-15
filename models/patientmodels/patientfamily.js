const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema.Types;

const patientfamilySchema = new mongoose.Schema(
  {
    patientId:{
        type: ObjectId,
        ref: "patients",
        required: true,
    },
    relationship:{
        type: String,
        required: true,
    },
    name:{
        type: String,
        required: true,
    },
    age:{
        type: String,
        required: true,
    },
    gender:{
        type: String,
        required: true,
    },
    bloodgroup:{
        type: String,
        required: true,
    }        
  },
  { timestamps: true }
);

const patientfamilyModel = mongoose.model("patientfamily", patientfamilySchema);
module.exports = patientfamilyModel;