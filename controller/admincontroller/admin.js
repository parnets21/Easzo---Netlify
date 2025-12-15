const adminModel = require("../../models/adminmodels/admins");

class Admin {
  async getallapprovedproduct(req, res) {
    try {
      let doctor = await adminModel.find({ status: "approved" });
      if (doctor) {
        return res.json({ doctors: doctor });
      } else {
        return res.status(404).json({ error: " Doctor didn't exist" });
      }
    } catch {
      return res.status(404).json({ error: "Something went wrong" });
    }
  }
}

const adminController = new Admin();
module.exports = adminController;
