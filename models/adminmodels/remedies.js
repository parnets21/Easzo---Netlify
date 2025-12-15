const mongoose = require("mongoose");

const remediesSchema = new mongoose.Schema(
{
    parentcategoryname:{
        type:String,
        required: true
    },
    categoryname:{
        type:String,
        required: true        
    }, 
    categoryurl:{
        type:String,
        required: true        
    },
    categoryimage:{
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

const remediesModel = mongoose.model("remedies", remediesSchema);
module.exports = remediesModel;