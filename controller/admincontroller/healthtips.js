const healthtipsModel = require("../../models/adminmodels/healthtips");

class healthtips {
  async addhealthtips(req, res) {
    let {  tips } = req.body;
    let file = req.file.filename;
    
    let addhealthtips = new healthtipsModel({
      img: file,
      tips: tips,
    });

    addhealthtips.save().then((data) => {
      return res.json({ healthtips: data });
    });
  }

  async gethealthtips(req, res) {
    let city = await healthtipsModel.find({});

    if (city) {
      return res.json({ healthtips: city });
    }
  }



  async deletehealthtips(req, res) {
    let id = req.params.id;
    const city = await healthtipsModel.deleteOne({ _id: id });
    if (city) {
      res.json({ sucess: "healthtips deleted " });
    }
  }
}

const healthtipsController = new healthtips();
module.exports = healthtipsController;
