const doctorreviewModel = require("../../models/doctormodels/doctorreviews");

class doctorreview{

    async postadddoctorreview(req, res){
        let { doctorId, patientId, dateandtime, review, rating } = req.body;        

        try{
            let newdoctorreview = new doctorreviewModel({
                doctorId, patientId, dateandtime, review, rating     
                
            })

            let save = newdoctorreview.save()

            if(save){
                return res.json({ success: "doctorreview added successfully"})
            }

        }catch(error){
            console.log(error)
        }
    }

    async getallpendingdoctorreview(req, res){
        let doctorreview = await doctorreviewModel.find({status: "pending"});

        if(doctorreview)
        {
            return res.json({doctorreview: doctorreview});
        }else{
            return res.status(403).json({error:"not able find doctorreview"})
        }
    }

    async getallaccepteddoctorreview(req, res){
        let doctorreview = await doctorreviewModel.find({status: "accepted"});

        if(doctorreview)
        {
            return res.json({doctorreview: doctorreview});
        }else{
            return res.status(403).json({error:"not able find doctorreview"})
        }
    }

    async getallrejecteddoctorreview(req, res){
        let doctorreview = await doctorreviewModel.find({status: "rejected"});

        if(doctorreview)
        {
            return res.json({doctorreview: doctorreview});
        }else{
            return res.status(403).json({error:"not able find doctorreview"})
        }
    }

    async getdoctorreview(req, res){
        let id = req.params.id;
        let doctorreview = await doctorreviewModel.find({doctorId: id, status: "accepted"});

        if(doctorreview)
        {
            return res.json({doctorreview: doctorreview});
        }else{
            return res.status(403).json({error:"not able find doctorreview"})
        }
    }

    async postacceptdoctorreview(req,res){
        let id = req.params.id;
    try {
    const data = await  consultationModel.findOneAndUpdate({ _id: id },{status:"accepted"});
    if(!data){
      return res.status(403).json({
        error: "Cannot able to find the review",
      });
    }
    else{
      return res.json({success:"accepted Successful"});
    }
  } catch (err) {
    console.log(err);
  }
    }

    async postrejectdoctorreview(req,res){
        let id = req.params.id;
    try {
    const data = await  consultationModel.findOneAndUpdate({ _id: id },{status:"rejected"});
    if(!data){
      return res.status(403).json({
        error: "Cannot able to find the review",
      });
    }
    else{
      return res.json({success:"rejected Successful"});
    }
  } catch (err) {
    console.log(err);
  }
    }
    
}

const doctorreviewController = new doctorreview();
module.exports = doctorreviewController;