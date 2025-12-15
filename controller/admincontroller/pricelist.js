const pricelistModel = require("../../models/adminmodels/pricelist");

class pricelist {
  async postprice(req, res) {
    let {
      category,
      subcategory,
      consultationmode,
      onlineconsultationmode,
      specialization,
      price,
      dctrcommission,
      easzocommission,
      razorpaycommission,
      day,
      pet,
      petmenu,
      petweight,
      daymode,
    } = req.body;

    try {
      let pricelist = pricelistModel({
        category,
        subcategory,
        consultationmode,
        onlineconsultationmode,
        specialization,
        price,
        dctrcommission,
        easzocommission,
        razorpaycommission,
        day,
        pet,
        petweight,
        petmenu,
        daymode,
      });

      let save = pricelist.save();

      if (save) {
        return res.json({ success: "price added" });
      }
    } catch (error) {
      console.log(error);
    }
  }


  async getdoctorprice(req, res) {
    let {
      category,
      subcategory,
      consultationmode,
      onlineconsultationmode,
      specialization    
    } = req.body;
    let pricelist = await pricelistModel.find({
      category,
      subcategory,
      consultationmode,
      onlineconsultationmode,
      specialization 
    });
    if (pricelist) {
      return res.json({ pricelist: pricelist });
    } else {
      return res.status(403).json({ error: "unable to fetch data" });
    }
  }

  async getnurseappointmentprice(req, res) {
    let { category, subcategory, day, daymode } = req.body;
    try {
      let price = await pricelistModel.find({
        category: category,
        subcategory: subcategory,
        day: day,
        daymode: daymode,
      });
      if (price) {
        return res.json({ price: price });
      } else {
        return res.status(500).json({ error: "price  didn't exist" });
      }
    } catch {
      return res.status(500).json({ error: "Something went wrong" });
    }
  }

  async getprice(req, res) {
    let pricelist = await pricelistModel.find({});
    if (pricelist) {
      return res.json({ pricelist: pricelist });
    } else {
      return res.status(403).json({ error: "unable to fetch data" });
    }
  }

  async deleteprice(req, res) {
    let id = req.params.id;
    const price = await pricelistModel.deleteOne({ _id: id });
    if (price) {
      return res.json({ success: "price deleted succefully" });
    } else {
      return res.status(404).json({ error: "Something Went Wrong" });
    }
  }
}

const pricelistController = new pricelist();
module.exports = pricelistController;
