const slidermodel = require("../../models/adminmodels/slider");

class Slider  {
    
    async postslider(req, res) {
        let file = req.file.filename
        console.log(file);
        let slider = new slidermodel({
            sliderimg : file
        })
         
        let sliderdata = slider.save();
        if(sliderdata){
            return res.json({success: "Slider added successfully"})
        }
        else{
            return res.json({error: "Slider not added"});
        }
        
    }
    
    async getslider(req, res) {
        let  allslider = await slidermodel.find({});
        if(allslider){
            return res.json({slider: allslider})
        }
        else{
            return res.json({error: "cannot able to fetch"})
        }
    }
    
     async deleteslider(req, res) {
         let id = req.params.id;
        let  allslider = await slidermodel.deleteOne({_id: id});
        if(allslider){
            return res.json({Sucess: "slider deleted"})
        }
        else{
            return res.json({error: "cannot able to fetch"})
        }
    }
} 

const sliderController = new Slider();
module.exports = sliderController;