const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema.Types;

const messageSchema = new mongoose.Schema(
{
    text:{
        type:String,        
    },
    createdAt:{
        // type: Date,
        type:String,        
    },   
    // user:{
    //     type:Map,
    //  },
    //  receiver:{
    //     type:Map,
    //  },
    user:{
        _id: {
            type: ObjectId,
        },
        name:{
            type: String,
        },
        avatar:{
            type: String,
        }
    },
    receiver:{
        _id: {
            type: ObjectId,
        },
        name:{
            type: String,
        },
        avatar:{
            type: String,
        }

    },
     image:{
         type: String,
     },
     file:{
         type: String,
     },
     type:{
         type: String,
     }, 
     imagefile:{
         type: String,
     }   
},
{ timestamps: true }
);

const messageModel = mongoose.model("messages", messageSchema);
module.exports = messageModel;
