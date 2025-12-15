const remediesModel = require("../../models/adminmodels/remedies");

class remedies{

    async postaddremedies(req, res){
        let { parentcategoryname, categoryname, categoryurl, categoryimage} = req.body;        

        try{
            let newremedies = new remediesModel({
                parentcategoryname, 
                categoryname, 
                categoryurl, 
                categoryimage,                
            })

            let save = newremedies.save()

            if(save){
                return res.json({ success: "remedies added successfully"})
            }

        }catch(error){
            console.log(error)
        }
    }

    async getallremedies(req, res){
        let remedies = await remediesModel.find({});

        if(remedies)
        {
            return res.json({remedies: remedies});
        }else{
            return res.status(403).json({error:"not able find remedies"})
        }
    }

    async postdeleteremedies(req, res){
        let id = req.params.id;
        const data = await  remediesModel.deleteOne({ _id: id });  
    
                  return res.json({success:"Successfully"});
      }

      async postactiveremedies(req,res){
        let id = req.params.id;
    try {
    const data = await  remediesModel.findOneAndUpdate({ _id: id },{status: true});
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

    async postinactiveremedies(req,res){
        let id = req.params.id;
    try {
    const data = await  remediesModel.findOneAndUpdate({ _id: id },{status: false});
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

const remediesController = new remedies();
module.exports = remediesController;