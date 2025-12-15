const packageModel = require("../../models/adminmodels/packages");

class packages {
  async postpackage(req, res) {
    let {
      price,
      employeecommission,
      easzocommission,
      razorpaycommission,
      pet,
      petmenu,
      petweight,
      packagename,
    } = req.body;

    try {
      let packages = packageModel({
        price,
        employeecommission,
        easzocommission,
        razorpaycommission,
        pet,
        petmenu,
        petweight,
        packagename,
      });

      let save = packages.save();

      if (save) {
        return res.json({ success: "package added" });
      }
    } catch (error) {
      console.log(error);
    }
  }

  async getpackage(req, res) {
    let packages = await packageModel.find({});
    if (packages) {
      return res.json({ packages: packages });
    } else {
      return res.status(403).json({ error: "unable to fetch data" });
    }
  }

  async deletepakcage(req, res) {
    let id = req.params.id;
    const packages = await packageModel.deleteOne({ _id: id });
    if (packages) {
      return res.json({ success: "package deleted succefully" });
    } else {
      return res.status(404).json({ error: "Something Went Wrong" });
    }
  }

  async getnurseappointmentprice(req, res) {
    let { category, subcategory, day, daymode } = req.body;
    try {
      let price = await packageModel.find({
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
}

const packageController = new packages();
module.exports = packageController;
