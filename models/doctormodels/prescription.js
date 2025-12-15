const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema.Types;

const prescriptionSchema = new mongoose.Schema(
  {
    patientId:{
        type: ObjectId,
        ref: "patients",
        required: true,
    },
    doctorId:{
        type: ObjectId,
        ref: "doctors",
        required: true,
    },
    conslutationId:{
        type: ObjectId,
        ref: "consultation",
        required: true,
    },
    medicines:{
        type:Array,
    },
     morning: {
      type: String,
    },
    evening: {
      type: String,
    },
    afternoon: {
      type: String,
    },
    summary:{
        type:String,
        required: true,
    },
    datetime:{
        type:String,
        required: true,
    }
},
{ timestamps: true }
);


const prescriptionModel = mongoose.model("prescriptions", prescriptionSchema);
module.exports = prescriptionModel;