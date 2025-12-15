const mongoose = require("mongoose");

const couponSchema = new mongoose.Schema(
{
    couponname:{
        type:String,
        required: true
    },    
    description:{
        type:String,
        required: true
    },
    noofcustomer:{
        type:Number,
        required: true
    },  
    nooftimespercustomer:{
        type:Number,
        required: true
    },    
    issuedate:{
        type:String,
        required: true
    },
    expiredate:{
        type:String,
        required: true
    },
    maxdiscount:{
        type:Number,
        required: true
    }, 
    discount:{
        type:Number,
        required: true
    },
    couponimage:{
        type:String,
        required: true
    },  
    mincartamount:{
        type:Number,
        required: true
    },
    maxcartamount:{
        type:Number,
        required: true
    },
    coupontype:{
        type:String,
        required: true
    },
    status:{
        type: Boolean,
        default: true,
        required: true
    }, 
},
{ timestamps: true }
);

const couponModel = mongoose.model("coupons", couponSchema);
module.exports = couponModel;