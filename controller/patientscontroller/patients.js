// const patientdetailModel = require("../../models/patientmodels/patientdetails");
// const patientaddressModel = require("../../models/patientmodels/patientaddress");
const patientfamilyModel = require("../../models/patientmodels/patientfamily");
const patientModel = require("../../models/patientmodels/patients");
const patientwalletModel = require("../../models/patientmodels/patientwallet");
const patientcontactModel = require("../../models/patientmodels/contact");
const nodemailer = require("nodemailer");

class Patient {
  // async postaddpatientdetail(req, res){
  //     let {
  //         patientId,
  //         name,
  //         phoneNumber,
  //         email,
  //         gender,
  //         dateofbirth,
  //         bloodgroup,
  //         maritalstatus,
  //         height,
  //         weight,
  //         preferredlanguage,
  //         allergies,
  //         livelocation
  //     } = req.body;

  //     let file = req.file.filename;

  //     if(
  //         !patientId|
  //         !name|
  //         !phoneNumber|
  //         !email|
  //         !gender|
  //         !dateofbirth|
  //         !bloodgroup|
  //         !maritalstatus|
  //         !height|
  //         !weight|
  //         !preferredlanguage|
  //         !allergies|
  //         !livelocation
  //     ){
  //         return res.status(401).json({ error: "All filled must be required" });
  //     }else {
  //         try{
  //             let patient = await  patientModel.findOneAndUpdate({ _id: patientId },{profilestatus: true});
  //             if(!patient){
  //                 return res.status(403).json({
  //                     error: "Cannot able to find the patient",
  //                   });
  //             }else{
  //             let newPatientdetails = new patientdetailModel({
  //                 patientId,
  //                 name,
  //                 phoneNumber,
  //                 profileimage : file ,
  //                 email,
  //                 gender,
  //                 dateofbirth,
  //                 bloodgroup,
  //                 maritalstatus,
  //                 height,
  //                 weight,
  //                 preferredlanguage,
  //                 allergies,
  //                 livelocation
  //             });
  //             newPatientdetails.save()
  //             .then((data)=>{
  //                 return res.json({ success: "Profile create successfully", profiledetails: data });
  //             })
  //             .catch((err) => {
  //                 console.log(err);
  //               });

  //         }
  //         }catch (err) {
  //             console.log(err);
  //           }
  //     }
  // }

  // async postaddpatientaddress(req, res){
  //     let {
  //         patientId,
  //         doorno,
  //         addressline,
  //         area,
  //         city,
  //         state,
  //         country,
  //         pincode
  //     } = req.body;

  //     if(
  //         !patientId|
  //         !doorno|
  //         !addressline|
  //         !area|
  //         !city|
  //         !state|
  //         !country|
  //         !pincode
  //     ){
  //         return res.status(401).json({ error: "All filled must be required" });
  //     }else{
  //         try{
  //             let newPatientaddress = new patientaddressModel({
  //                 patientId,
  //                 doorno,
  //                 addressline,
  //                 area,
  //                 city,
  //                 state,
  //                 country,
  //                 pincode
  //             });

  //             let save = newPatientaddress.save();
  //             if (save) {
  //                 return res.json({ success: "Patient Address create successfully" });
  //               }
  //           }catch (err) {
  //               console.log(err);
  //             }
  //     }
  // }

  async postaddpatientfamily(req, res) {
    let { patientId, relationship, name, age, gender, bloodgroup } = req.body;

    if (!patientId | !relationship | !name | !age | !gender | !bloodgroup) {
      return res.status(401).json({ error: "All filled must be required" });
    } else {
      try {
        let newPatientfamily = new patientfamilyModel({
          patientId,
          relationship,
          name,
          age,
          gender,
          bloodgroup,
        });

        let save = newPatientfamily.save();
        if (save) {
          return res.json({ success: "Patient Family create successfully" });
        }
      } catch (err) {
        console.log(err);
      }
    }
  }

  // async getallpatientdetail(req, res){
  //     try{
  //         let patientdetails = await patientdetailModel.aggregate([
  //             {
  //               '$lookup': {
  //                 'from': 'patientaddresses',
  //                 'localField': 'patientId',
  //                 'foreignField': 'patientId',
  //                 'as': 'address'
  //               }
  //             }, {
  //               '$lookup': {
  //                 'from': 'patients',
  //                 'localField': 'patientId',
  //                 'foreignField': '_id',
  //                 'as': 'details'
  //               }
  //             }
  //           ]);
  //         return res.json({patientdetails : patientdetails});
  //     } catch {
  //         return res.status(404).json({error: "Something went wrong"});
  //       }
  // }

  async getpatientprofile(req, res) {
    let patientId = req.params.id;
    try {
      let patientprofile = await patientModel.find({ _id: patientId });
      if (patientprofile) {
        return res.json({ patientdetails: patientprofile });
      } else {
        return res.status(404).json({ error: "Patient profile didn't exist" });
      }
    } catch {
      return res.status(404).json({ error: "Something went wrong" });
    }
  }

  async getpatients(req, res) {
    try {
      let patientprofile = await patientModel.find({});
      if (patientprofile) {
        return res.json({ patientdetails: patientprofile });
      } else {
        return res.status(404).json({ error: "Patient profile didn't exist" });
      }
    } catch {
      return res.status(404).json({ error: "Something went wrong" });
    }
  }

  // async getpatientaddress(req, res){
  //     let  patientId  = req.params.id;
  //     try{
  //         let patientaddress = await patientaddressModel.find({patientId: patientId});
  //         if(patientaddress){
  //         return res.json({patientaddress : patientaddress});
  //         }else{
  //             return res.status(404).json({error: "Patient address didn't exist"});
  //         }
  //     }catch{
  //         return res.status(404).json({error: "Something went wrong"});
  //     }
  // }

  async getpatientfamily(req, res) {
    let patientId = req.params.id;
    try {
      let patientfamily = await patientfamilyModel.find({
        patientId: patientId,
      });
      if (patientfamily) {
        return res.json({ patientfamily: patientfamily });
      } else {
        return res.status(404).json({ error: "Patient familly didn't exist" });
      }
    } catch {
      return res.status(404).json({ error: "Something went wrong" });
    }
  }

  async getpatientdetails(req, res) {
    let patientId = req.params.id;
    try {
      let patientfamily = await patientfamilyModel.find({
        patientId: patientId,
      });
      // let patientaddress = await patientaddressModel.find({patientId: patientId});
      let patientprofile = await patientModel.find({ _id: patientId });
      if (patientfamily) {
        return res.json({
          patientfamily: patientfamily,
          patientdetails: patientprofile,
        });
      } else {
        return res.status(404).json({ error: "Patient familly didn't exist" });
      }
    } catch {
      return res.status(404).json({ error: "Something went wrong" });
    }
  }

  async updatesocketid(req, res) {
    let { socketId, patientId } = req.body;
    try {
      await patientModel.findOneAndUpdate(
        { _id: patientId },
        { socketId: socketId }
      );
      const data1 = await patientModel.findOne({ _id: patientId });
      if (!data1) {
        return res.status(403).json({
          error: "Cannot able to find the user",
        });
      } else {
        return res.json({ user: data1 });
      }
    } catch (err) {
      console.log(err);
    }
  }

  async updatelocation(req, res) {
    let { patientId, livelocation, pincode } = req.body;
    try {
      const data = await patientModel.findOneAndUpdate(
        { _id: patientId },
        { livelocation: livelocation, pincode: pincode }
      );
      if (!data) {
        return res.status(403).json({
          error: "Cannot able to find the user",
        });
      } else {
        return res.json({ user: data });
      }
    } catch (err) {
      console.log(err);
    }
  }

  async postdeletefamilymembers(req, res) {
    let id = req.params.id;
    const data = await patientfamilyModel.deleteOne({ _id: id });

    return res.json({ success: "Successfully" });
  }

  async updatepatientdetails(req, res) {
    let {
      patientId,
      name,
      phoneNumber,
      email,
      gender,
      dateofbirth,
      bloodgroup,
      maritalstatus,
      height,
      weight,
      preferredlanguage,
      allergies,
      livelocation,
    } = req.body;
    let file;
    if (req.file) {
      file = req.file.filename;
    } else {
      file = req.body.profileimage;
    }

    if (
      !patientId |
      !name |
      !phoneNumber |
      !email |
      !gender |
      !dateofbirth |
      !bloodgroup |
      !maritalstatus |
      !height |
      !weight |
      !preferredlanguage |
      !allergies |
      !livelocation
    ) {
      return res.status(401).json({ error: "All filled must be required" });
    } else {
      try {
        await patientModel
          .findOneAndUpdate(
            { _id: patientId },
            {
              name,
              phoneNumber,
              profileimage: file,
              email,
              gender,
              dateofbirth,
              bloodgroup,
              maritalstatus,
              height,
              weight,
              preferredlanguage,
              allergies,
              livelocation,
            }
          )
          .then((data) => {
            return res.json({
              success: "Profile create successfully",
              profiledetails: data,
            });
          })
          .catch((err) => {
            console.log(err);
          });
      } catch (err) {
        console.log(err);
      }
    }
  }

  // async updatepatientaddress(req,res){
  //   let {
  //       patientId,
  //       doorno,
  //       addressline,
  //       area,
  //       city,
  //       state,
  //       country,
  //       pincode
  //   } = req.body;

  //   if(
  //       !patientId|
  //       !doorno|
  //       !addressline|
  //       !area|
  //       !city|
  //       !state|
  //       !country|
  //       !pincode
  //   ){
  //       return res.status(401).json({ error: "All filled must be required" });
  //   }else{
  //       try{
  //            await patientaddressModel.findOneAndUpdate({patientId: patientId},{

  //               doorno,
  //               addressline,
  //               area,
  //               city,
  //               state,
  //               country,
  //               pincode
  //           }) .then((data)=>{
  //               return res.json({ success: "Patient Address create successfully", profileaddress: data });
  //           })
  //           .catch((err) => {
  //               console.log(err);
  //             });

  //         }catch (err) {
  //             console.log(err);
  //           }
  //   }
  // }

  async postblockpatient(req, res) {
    let patient = req.params.id;
    try {
      const data = await patientModel.findOneAndUpdate(
        { _id: patient },
        { blockstatus: true }
      );
      if (!data) {
        return res.status(403).json({
          error: "Cannot able to find the patient",
        });
      } else {
        return res.json({ success: "Blocked Successful" });
      }
    } catch (err) {
      console.log(err);
    }
  }

  async postunblockpatient(req, res) {
    let patient = req.params.id;
    try {
      const data = await patientModel.findOneAndUpdate(
        { _id: patient },
        { blockstatus: false }
      );
      if (!data) {
        return res.status(403).json({
          error: "Cannot able to find the patient",
        });
      } else {
        return res.json({ success: "Unblocked Successful" });
      }
    } catch (err) {
      console.log(err);
    }
  }

  async updatepatientwallet(req, res) {
    let { patientId, amount } = req.body;

    if (!patientId | !amount) {
      return res.status(401).json({ error: "All filled must be required" });
    } else {
      try {
        await patientwalletModel
          .findOneAndUpdate(
            { patientId: patientId },
            {
              amount,
            }
          )
          .then((data) => {
            return res.json({
              success: "Patient wallet update successfully",
              wallet: data,
            });
          })
          .catch((err) => {
            console.log(err);
          });
      } catch (err) {
        console.log(err);
      }
    }
  }

  async postaddpatientwallet(req, res) {
    let { patientId, amount } = req.body;

    if (!patientId | !amount) {
      return res.status(401).json({ error: "All filled must be required" });
    } else {
      try {
        let newPatientaddress = new patientwalletModel({
          patientId,
          amount,
        });

        let save = newPatientaddress.save();
        if (save) {
          return res.json({ success: "Patient wallet create successfully" });
        }
      } catch (err) {
        console.log(err);
      }
    }
  }

  async getpatientwallet(req, res) {
    let patientId = req.params.id;
    try {
      let wallet = await patientwalletModel.find({ patientId: patientId });
      if (wallet) {
        return res.json({ wallet: wallet });
      } else {
        return res.status(500).json({ error: "Patient wallet didn't exist" });
      }
    } catch {
      return res.status(500).json({ error: "Something went wrong" });
    }
  }
  
  
  async deletepatient(req, res) {
    let patientId = req.params.id;
    try {
      let wallet = await patientModel.deleteOne({ _id: patientId });
      if (wallet) {
        return res.json({ sucess: "deleted" });
      } else {
        return res.status(500).json({ error: "Patient wallet didn't exist" });
      }
    } catch {
      return res.status(500).json({ error: "Something went wrong" });
    }
  }
  
  async postpatientcontact(req, res) {
    let { patientId, name, email, message, team } = req.body;

    try {
      if (!name | !email | !message) {
        return res.status(401).json({ error: "All filled must be required" });
      } else {
        let contact = new patientcontactModel({
          patientId,
          name,
          email,
          message,
          team,
        });
        let save = contact.save();
        if (save) {
          return res.json({ success: "Thank You we will contact ASAP" });
        }
      }
    } catch (err) {
      console.log(err);
    }
  }

  async getpatientcontact(req, res) {
    try {
      let patient = await patientcontactModel.find({});
      if (patient) {
        return res.json({ patient: patient });
      } else {
        return res.status(404).json({ error: " patient didn't exist" });
      }
    } catch {
      return res.status(404).json({ error: "Something went wrong" });
    }
  }
  
   async assignpatientcontact(req, res) {
       let id = req.params.id
    try {
      let doctor = await patientcontactModel.findOneAndUpdate({_id: id},{
          status: "assigned"
      });
      if (doctor) {
        return res.json({ success: "Status Updated" });
      } else {
        return res.status(404).json({ error: " Doctor didn't exist" });
      }
    } catch {
      return res.status(404).json({ error: "Something went wrong" });
    }
  }
  
  
  
async postcontactmail(req, res) {
    let { fname, lname, email, number, discuss, msg } = req.body;

    const patient = nodemailer.createTransport({
    //   service: "gmail",
     host: "smtp.easzo.com", //replace with your email provider
     port: 465,
     secure: true,
      auth: {
        user: "support@easzo.com",
        pass: "Easzo@123",
      },
    });

    const mailOptions = {
      from: "support@easzo.com",
      to: email,
      subject: "Patient Contact Support",
      text: `email : ${email}`,
    //   html: "<h4>Name : </h4> <p> ${number}</p>",
    };

    patient.sendMail(mailOptions, function (error, info) {
      if (error) {
        console.log(error);
      } else {
        console.log("Email sent: " + info.response);
        return res.json({ success: "mail send" });
      }
    });
  }
}

const patientController = new Patient();
module.exports = patientController;
