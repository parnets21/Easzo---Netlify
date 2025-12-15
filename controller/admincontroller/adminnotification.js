const adminnotificationModel = require("../../models/adminmodels/adminnotification");

class adminnotification {
  async addadminnotification(req, res) {
    let { notification } = req.body;

    let addnotification = new adminnotificationModel({
  
      notification: notification,
    });

    addnotification.save().then((data) => {
      return res.json({ notification: data });
    });
  }

  async getadminnotification(req, res) {
    let notification = await adminnotificationModel.find({});

    if (notification) {
      return res.json({ notification: notification });
    }
  }



  async deleteadminnotification(req, res) {
    let id = req.params.id;
    const notification = await adminnotificationModel.deleteOne({ _id: id });
    if (notification) {
      res.json({ sucess: "notification  deleted " });
    }
  }
}

const adminnotificationController = new adminnotification();
module.exports = adminnotificationController;
