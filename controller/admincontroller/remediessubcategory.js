const remediessubcategoryModel = require("../../models/adminmodels/remediessubcategory");

class remediessubcategory{

    async postaddremediessubcategory(req, res){
        let { subcategoryname, categoryname, subcategoryimage} = req.body;        

        try{
            let newremediessubcategory = new remediessubcategoryModel({
                subcategoryname, 
                categoryname, 
                subcategoryimage,                
            })

            let save = newremediessubcategory.save()

            if(save){
                return res.json({ success: "remediessubcategory added successfully"})
            }

        }catch(error){
            console.log(error)
        }
    }

    async getallremediessubcategory(req, res){
        let remediessubcategory = await remediessubcategoryModel.find({});

        if(remediessubcategory)
        {
            return res.json({remediessubcategory: remediessubcategory});
        }else{
            return res.status(403).json({error:"not able find remediessubcategory"})
        }
    }
    
}

const remediessubcategoryController = new remediessubcategory();
module.exports = remediessubcategoryController;