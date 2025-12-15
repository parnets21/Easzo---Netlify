const couponModel = require("../../models/adminmodels/coupon");

class coupon{

    async postaddcoupon(req, res){
        let { couponname, noofcustomer, nooftimespercustomer, description, issuedate, expiredate, maxdiscount, discount, couponimage, mincartamount, maxcartamount, coupontype} = req.body;        

        try{
            let newcoupon = new couponModel({
                couponname, 
                noofcustomer, 
                nooftimespercustomer, 
                description, 
                issuedate, 
                expiredate, 
                maxdiscount, 
                discount, 
                couponimage, 
                mincartamount, 
                maxcartamount, 
                coupontype  
                
            })

            let save = newcoupon.save()

            if(save){
                return res.json({ success: "coupon added successfully"})
            }

        }catch(error){
            console.log(error)
        }
    }

    async getallcoupon(req, res){
        let coupon = await couponModel.find({});

        if(coupon)
        {
            return res.json({coupon: coupon});
        }else{
            return res.status(403).json({error:"not able find coupon"})
        }
    }
    
    
     async checkdiscountcode(req, res) {
    let code = req.params.id;
    
    let promocode = await promocodeModel.findOne({couponname: code});

    if (promocode) {
      return res.json({ promocode: promocode });
    } else {
      return res.status(500).json({ error: "not able find promocode" });
    }
  }
  
  
     async postdeletecoupon(req, res){
        let id = req.params.id;
        const data = await  couponModel.deleteOne({ _id: id });  
    
                  return res.json({success:"Successfully"});
      }

      async postactivecoupon(req,res){
        let id = req.params.id;
    try {
    const data = await  couponModel.findOneAndUpdate({ _id: id },{status: true});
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

    async postinactivecoupon(req,res){
        let id = req.params.id;
    try {
    const data = await  couponModel.findOneAndUpdate({ _id: id },{status: false});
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

const couponController = new coupon();
module.exports = couponController;