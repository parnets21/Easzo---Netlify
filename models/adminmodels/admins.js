const mongoose = require("mongoose");

const adminSchema = new mongoose.Schema(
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
      default: 3, // By default 0 for customer signup 1 for admin signup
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
  humancare:{
      type:Boolean,
      default:false
  },
  petcare:{
      type:Boolean,
      default:false
  },
  adddoctor:{
      type:Boolean,
      default:false
  },  
  packages:{
      type:Boolean,
      default:false
  },
  walletmanagment:{
      type:Boolean,
      default:false
  },
  discountmanagment:{
      type:Boolean,
      default:false
  },
  ledger:{
      type:Boolean,
      default:false
  },
  state:{
      type:Boolean,
      default:false
  },
  city:{
      type:Boolean,
      default:false
  },
  specialization:{
      type:Boolean,
      default:false
  },
   symptoms:{
      type:Boolean,
      default:false
  },
   pricelist:{
      type:Boolean,
      default:false
  },
   approvalrequest:{
      type:Boolean,
      default:false
  }, 
  feedbackmanagment:{
      type:Boolean,
      default:false
  },
  bannermanagment:{
      type:Boolean,
      default:false
  },
   addnotification:{
      type:Boolean,
      default:false
  },
   patient:{
      type:Boolean,
      default:false
  },
   contactsupport:{
      type:Boolean,
      default:false
  },
   appointments:{
      type:Boolean,
      default:false
  },
  },
  { timestamps: true }
);

const adminModel = mongoose.model("admins", adminSchema);
module.exports = adminModel;
