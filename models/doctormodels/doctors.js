const mongoose = require("mongoose");
const autoIncrement = require("mongoose-auto-increment");

const doctorSchema = new mongoose.Schema(
  {
    easzoId: {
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
    oldpassword: {
      type: Array,
      maxItems: 3,
    //   validate: {
    //     validator: function(v,x,z) {
    //         return !(this.todoList.length > 2);  
    //     }, 
    //     message: props => `${props.value} exceeds maximum array size (10)!`
    //   },
    },
    userRole: {
      type: Number,
      default: 1,
      required: true,
    },
    phoneNumber: {
      type: Number,
      required: true,
      trim: true,
      index: { unique: true },
      match: /^\+?([0-9]{2})\)?[-. ]?([0-9]{4})[-. ]?([0-9]{4})$/,
    },
    gender: {
      type: String,
    },
    category: {
      type: String,
      required: true,
    },
    profileimage: {
      type: String,
    },
    profession: {
      type: String,
      required: true,
    },
    licenseno: {
      type: String,
    },
    regno: {
      type: String,
    },
    prooftype: {
      type: String,
    },
    proof: {
      type: String,
    },
    specialisation: {
      type: String,
    },
    nursespecialisation: {
      type: Array,
    },
    address: {
      type: String,
    },
    clinicdetails: {
      type: String,
    },
    state: {
      type: String,
    },
    city: {
      type: String,
    },
    workplace: {
      type: String,
    },
    qualification: {
      type: String,
    },
    experience: {
      type: String,
    },
    certificate: {
      type: String,
    },
    alternativeNumber: {
      type: String,
    },
    vaccination: {
      type: String,
    },
    language: {
      type: String,
    },
    radius: {
      type: String,
    },
    fees: {
      type: Number,
      default: 0,
    },
    audiofee: {
      type: Number,
      default: 0,
    },
    videofee: {
      type: Number,
      default: 0,
    },
    chatfee: {
      type: Number,
      default: 0,
    },
    homefee: {
      type: Number,
      default: 0,
    },
    bankname: {
      type: String,
      default: "Enter Bank Name",
    },
    accontno: {
      type: Number,
      default: 0,
    },
    accountholdername: {
      type: String,
      default: "Enter Account Holder Name",
    },
    bankcode: {
      type: String,
      default: "Enter IFSC Code",
    },
    consultationmode: {
      type: String,
    },
    remark: {
      type: String,
    },
    socketId: {
      type: String,
    },
    daycareimage: {
      type: Array,
    },
    consultationtype: {
      type: String,
    },
    pets: {
      type: String,
    },
    operation: {
      type: String,
    },
    staff: {
      type: String,
    },
    approvestatus: {
      type: String,
      default: "notapproved",
      enum: ["notapproved", "approved", "pending", "rejected"],
    },
    status: {
      type: String,
      default: "offline",
      enum: ["offline", "online"],
    },
    blockstatus: {
      type: Boolean,
      default: false,
      enum: ["false", "true"],
    },
  },
  { timestamps: true }
);

autoIncrement.initialize(mongoose.connection);
doctorSchema.plugin(autoIncrement.plugin, {
  model: "post", // collection or table name in which you want to apply auto increment
  field: "easzoId", // field of model which you want to auto increment
  prefix: "D",
  startAt: 200000, // start your auto increment value from 1
  incrementBy: 1, // incremented by 1
});

const doctorModel = mongoose.model("doctors", doctorSchema);
module.exports = doctorModel;
