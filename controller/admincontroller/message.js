const messageModel = require("../../models/adminmodels/message");

class message{
   async postaddmessage(req,res){
       let {text, createdAt, user, receiver, type} = req.body;
       try{
       let newmessage = new messageModel({
           text: text,
           createdAt: createdAt,
           user: user,
           receiver: receiver,
           type: type,
       });
       let save = newmessage.save();
       if(save){
        return res.json({ success: "message create successfully" });
       }
       }catch (err) {
        console.log(err);
      }      
    }

    async postaddimagemessage(req,res){
      let {createdAt, user, receiver, type, image} = req.body;
      let file = req.files[0].filename;
      try{
      let newmessage = new messageModel({
          imagefile: file,
          image: image,
          createdAt: createdAt,
          user: JSON.parse(user),
          receiver: JSON.parse(receiver),
          type: type,
      });
      let save = newmessage.save();
      if(save){
       return res.json({ success: "message create successfully" });
      }
      }catch (err) {
       console.log(err);
     }      
   }

    async getmessage(req, res){
      let senderId = req.params.senderId;
      let receiverId = req.params.receiverId;
       let message = await messageModel.find({$or:[{$and:[{"user._id": senderId},{"receiver._id": receiverId}]},{$and:[{"user._id": receiverId},{"receiver._id": senderId}]}]});
      //  let data = await requestModel.find({$and:[{senderId: receiverId},{receiverId: senderId}]});
       if( message ){
          //  console.log(data, user);
           return res.json({message: message});
       }
       else{
          return res.status(403).json({error:"not found"});
       }
    }
}

const messageController = new message();
module.exports = messageController;