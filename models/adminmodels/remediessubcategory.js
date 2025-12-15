const mongoose = require("mongoose");

const remediessubcategorySchema = new mongoose.Schema(
{   
    categoryname:{
        type:String,
        required: true        
    }, 
    subcategoryname:{
        type:String,
        required: true        
    },
    subcategoryimage:{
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

const remediessubcategoryModel = mongoose.model("remediessubcategory", remediessubcategorySchema);
module.exports = remediessubcategoryModel;