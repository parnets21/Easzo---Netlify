const transactionModel = require("../../models/patientmodels/transaction");
const Razorpay = require("razorpay");

const razorpay = new Razorpay({
  key_id: "rzp_test_XG848yuREhCiom",
  key_secret: "zMAxwttswRnnnunVxFunxdgd",
});
class transaction {
  async posttransactionorderdetails(req, res) {
    try {
      let {
        patientId,
        paymentId,
        consultationId,
        amount,
        patientname,
        patientnumber,
        patientemail,
      } = req.body;
      let transorderdetail = new transactionModel({
        patientId,
        consultationId,
        amount: amount / 100,
        patientname,
        paymentId,
        patientnumber,
        patientemail,
        
      });
      // const response = await razorpay.transactionModel.create(transorderdetail);
      // console.log(amount);
      transorderdetail
        .save()
        .then(async (data) => {
          return res.json({
            success: "Transcation Completed",
            data: data,
          });
        })
        .catch((err) => {
          console.log(err);
        });
    } catch (error) {
      console.log(error);
    }
  }
  
    async gettransaction(req, res) {
    // let patientId = req.params.id;
    try {
      let patientprofile = await transactionModel.find({  });
      if (patientprofile) {
        return res.json({ transaction: patientprofile });
      } else {
        return res.status(404).json({ error: "transaction didn't exist" });
      }
    } catch {
      return res.status(404).json({ error: "Something went wrong" });
    }
  }

}

const transactionController = new transaction();
module.exports = transactionController;
