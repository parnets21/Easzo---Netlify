const mongoose = require("mongoose");

const subadminSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      maxlength: 32,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      index: { unique: true },
      match: /^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/,
    },
    password: {
      type: String,
      required: true,
    },
    userRole: {
      type: Number,
      default: 4, // By default 0 for customer signup 1 for subadmin signup
      required: true,
    },
    phoneNumber: {
      type: Number,
      required: true,
      trim: true,
      index: { unique :true},
      match: /^\+?([0-9]{2})\)?[-. ]?([0-9]{4})[-. ]?([0-9]{4})$/,
    },   
    status:{
      type:String,
      default:"offline",
      enum: [
        "offline",
        "online"                
  ],

    },
    subadmin:{
        type:Boolean,
        default:false
    },
    patient:{
        type:Boolean,
        default:false
    },
    doctor:{
        type:Boolean,
        default:false
    },
    pharmacy:{
        type:Boolean,
        default:false
    },
    doctor:{
        type:Boolean,
        default:false
    },
    product:{
        type:Boolean,
        default:false
    },
    orders:{
        type:Boolean,
        default:false
    },
    consultation:{
        type:Boolean,
        default:false
    },
    disease:{
        type:Boolean,
        default:false
    },
    specialization:{
        type:Boolean,
        default:false
    },
    promocode:{
        type:Boolean,
        default:false
    },
    healthpackage:{
        type:Boolean,
        default:false
    },
  },
  { timestamps: true }
);

const subadminModel = mongoose.model("subadmins", subadminSchema);
module.exports = subadminModel;