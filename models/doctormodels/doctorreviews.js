const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema.Types;

const doctorreviewsSchema = new mongoose.Schema(
  {
    doctorId:{
        type: ObjectId,
        ref: "doctors",
        required: true,
    },
    patientId:{
        type: ObjectId,
        ref: "patients",
        required: true,
    },
    dateandtime:{
        type: String,
    },
    review:{
        type: String,
    },
    rating:{
        type: Number,
    },
    status:{
        type: String,
        default:"pending",
        enum: [
            "pending",
            "accepted", 
            "rejected"
        ]
    }
},
{ timestamps: true }
);

const doctorreviewsModel = mongoose.model("doctorreviews", doctorreviewsSchema);
module.exports = doctorreviewsModel;