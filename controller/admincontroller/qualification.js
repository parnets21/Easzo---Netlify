const qualificationModel = require("../../models/adminmodels/qualification");

class qualification{

    async postaddqualification(req, res){
        let { qualification } = req.body;        

        try{
            let newqualification = new qualificationModel({
                qualification: qualification      
                
            })

            let save = newqualification.save()

            if(save){
                return res.json({ success: "qualification added successfully"})
            }

        }catch(error){
            console.log(error)
        }
    }

    async getallqualification(req, res){
        let qualification = await qualificationModel.find({status: true});

        if(qualification)
        {
            return res.json({qualification: qualification});
        }else{
            return res.status(403).json({error:"not able find qualification"})
        }
    }

    async postdeletequalification(req, res){
        let id = req.params.id;
        const data = await  qualificationModel.deleteOne({ _id: id });  
    
                  return res.json({success:"Successfully"});
      }

      async postactivequalification(req,res){
        let id = req.params.id;
    try {
    const data = await  qualificationModel.findOneAndUpdate({ _id: id },{status: true});
    if(!data){
      return res.status(403).json({
        error: "Cannot able to find ",
      });
    }
    else{
      return res.json({success:"Active Successful"});
    }
  } catch (err) {
    console.log(err);
  }
    }

    async postinactivequalification(req,res){
        let id = req.params.id;
    try {
    const data = await  qualificationModel.findOneAndUpdate({ _id: id },{status: false});
    if(!data){
      return res.status(403).json({
        error: "Cannot able to find ",
      });
    }
    else{
      return res.json({success:"Inactive Successful"});
    }
  } catch (err) {
    console.log(err);
  }
    }

    
}

const qualificationController = new qualification();
module.exports = qualificationController;