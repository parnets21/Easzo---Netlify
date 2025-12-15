const faqModel = require("../../models/adminmodels/faq");

class faq{

    async postaddfaq(req, res){
        let { question, answer } = req.body;        

        try{
            let newfaq = new faqModel({
                answer:answer,
                question: question      
                
            })

            let save = newfaq.save()

            if(save){
                return res.json({ success: "faq added successfully"})
            }

        }catch(error){
            console.log(error)
        }
    }

    async getallfaq(req, res){
        let faq = await faqModel.find({status: true});

        if(faq)
        {
            return res.json({faq: faq});
        }else{
            return res.status(403).json({error:"not able find faq"})
        }
    }

    async postdeletefaq(req, res){
        let id = req.params.id;
        const data = await  faqModel.deleteOne({ _id: id });  
    
                  return res.json({success:"Successfully"});
      }

      async postactivefaq(req,res){
        let id = req.params.id;
    try {
    const data = await  faqModel.findOneAndUpdate({ _id: id },{status: true});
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

    async postinactivefaq(req,res){
        let id = req.params.id;
    try {
    const data = await  faqModel.findOneAndUpdate({ _id: id },{status: false});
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

    // async getfaq(req, res){
    //     let { faq } = req.body
    //     let disease = await faqModel.findOne({faq: faq});

    //     if(disease)
    //     {
    //         return res.json({disease: disease});
    //     }else{
    //         return res.status(403).json({error:"not able find faq"})
    //     }
    // }
    
}

const faqController = new faq();
module.exports = faqController;