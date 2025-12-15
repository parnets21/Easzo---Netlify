const cityModel = require("../../models/adminmodels/city");

class City {
  async addcity(req, res) {
    let { statename, cityname } = req.body;

    let addcity = new cityModel({
      statename: statename,
      cityname: cityname,
    });

    addcity.save().then((data) => {
      return res.json({ city: data });
    });
  }

  async getcity(req, res) {
    let city = await cityModel.find({});

    if (city) {
      return res.json({ city: city });
    }
  }

  async getstatecity(req, res) {
    let { statename } = req.body;
    let city = await cityModel.find({ statename: statename });

    if (city) {
      return res.json({ city: city });
    }
  }

  async deletecity(req, res) {
    let id = req.params.id;
    const city = await cityModel.deleteOne({ _id: id });
    if (city) {
      res.json({ sucess: "city name deleted " });
    }
  }
}

const cityController = new City();
module.exports = cityController;
