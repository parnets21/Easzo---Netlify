const mongoose = require("mongoose");

const qualificationSchema = new mongoose.Schema(
{
    qualification:{
        type:String,
        required: true
    },    
    status:{
        type:Boolean,
        default: true,
    }
},
{ timestamps: true }
);

const qualificationModel = mongoose.model("qualifications", qualificationSchema);
module.exports = qualificationModel;