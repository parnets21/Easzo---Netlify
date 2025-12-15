const mongoose = require("mongoose");
const autoIncrement = require("mongoose-auto-increment");

const patientSchema = new mongoose.Schema(
  {
    easzoId:{
      type: String,
    },
    profileimage:{
      type: String,
    },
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
      default: 0, 
      required: true,
    },
    phoneNumber: {
      type: Number,
      required: true,
      trim: true,
      index: { unique :true},
      match: /^\+?([0-9]{2})\)?[-. ]?([0-9]{4})[-. ]?([0-9]{4})$/,
    },  
    gender:{
      type: String,
    },
    dateofbirth: {
      type: String,
      default: null,
    }, 
    livelocation:{
      type: String,
    },
    pincode:{
      type: Number,
    },
    verified: {
      type: Boolean,
      default: false,
    },
    profilestatus:{
      type: Boolean,
      default: false,
    },
    socketId:{
      type:String,
    },    
    status:{
      type:String,
      default:"offline",
      enum: [
        "offline",
        "online"                
  ], },
  blockstatus:{
    type:Boolean,
    default:false

  }
  },
  { timestamps: true }
);

autoIncrement.initialize(mongoose.connection);
patientSchema.plugin(autoIncrement.plugin, {
  model: "post", // collection or table name in which you want to apply auto increment
  field: "easzoId", // field of model which you want to auto increment
  prefix: "P",
  startAt: 500000, // start your auto increment value from 1
  incrementBy: 1, // incremented by 1
});

const patientModel = mongoose.model("patients", patientSchema);
module.exports = patientModel;
