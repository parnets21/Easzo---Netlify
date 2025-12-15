const doctorModel = require("../../models/doctormodels/doctors");
const doctorslotModel = require("../../models/doctormodels/doctorslots");
const doctortimeslotModel = require("../../models/doctormodels/doctortimeslot");
const doctorscontactModel = require("../../models/doctormodels/contact");
const feedetailsModel = require("../../models/doctormodels/feedetails");
const bankdetailsModel = require("../../models/doctormodels/bankdetails");
const notificationModel = require("../../models/adminmodels/notification");
const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const axios = require("axios");

class Doctor {
  async postaddDoctortimeslots(req, res) {
    let {
      doctorId,
      time,
      day,
      slot1,
      slot2,
      slot3,
      slot4,
      slot5,
      slot6,
      slot7,
      slot8,
      slot9,
      slot10,
      slot11,
      slot12,
    } = req.body;

    if (!doctorId | !time | !day) {
      return res.status(401).json({ error: "All filled must be required" });
    } else {
      try {
        let newdoctortimeslots = new doctortimeslotModel({
          doctorId,
          time,
          day,
          slot1,
          slot2,
          slot3,
          slot4,
          slot5,
          slot6,
          slot7,
          slot8,
          slot9,
          slot10,
          slot11,
          slot12,
        });

        let save = newdoctortimeslots.save();
        if (save) {
          return res.json({ success: "doctor timeslot create successfully" });
        }
      } catch (err) {
        console.log(err);
      }
    }
  }

  async postaddslots(req, res) {
    let { doctorId, daytype, intime, outtime, date } = req.body;

    try {
      if (!doctorId | !intime | !outtime | !date | !daytype) {
        return res.status(401).json({ error: "All filled must be required" });
      } else {
        let newslots = new doctorslotModel({
          doctorId,
          intime,
          outtime,
          daytype,
          date,
        });
        let save = newslots.save();
        if (save) {
          return res.json({ success: "doctor timeslot create successfully" });
        }
      }
    } catch (err) {
      console.log(err);
    }
  }

  async getdoctorslot(req, res) {
    let doctorId = req.params.id;
    let day = req.params.day;
    let daytype = req.params.daytype;

    try {
      let doctortimeslot = await doctorslotModel.find({
        date: day,
        doctorId: doctorId,
        daytype: daytype,
      });
      if (doctortimeslot) {
        return res.json({ doctortimeslot: doctortimeslot });
      } else {
        return res.status(404).json({ error: "doctor timeslot didn't exist" });
      }
    } catch {
      return res.status(404).json({ error: "Something went wrong" });
    }
  }

  async getdoctordateslot(req, res) {
    let doctorId = req.params.id;
    let day = req.params.day;

    try {
      let doctortimeslot = await doctorslotModel.find({
        date: day,
        doctorId: doctorId,
      });
      if (doctortimeslot) {
        return res.json({ doctortimeslot: doctortimeslot });
      } else {
        return res.status(404).json({ error: "doctor timeslot didn't exist" });
      }
    } catch {
      return res.status(404).json({ error: "Something went wrong" });
    }
  }

  async postdeleteslot(req, res) {
    let id = req.params.id;
    const data = await doctorslotModel.deleteOne({ _id: id });

    return res.json({ success: "Successfully" });
  }

  async postupdateslot(req, res) {
    let { timeId, daytype, intime, outtime } = req.body;

    try {
      if (!timeId | !intime | !outtime | !daytype) {
        return res.status(401).json({ error: "All filled must be required" });
      } else {
        let newslots = await doctorslotModel.findOneAndUpdate(
          {
            _id: timeId,
            daytype,
          },
          {
            intime,
            outtime,
          }
        );
        console.log(newslots);
        if (newslots) {
          return res.json({ success: "doctor timeslot update successfully" });
        }
      }
    } catch (err) {
      console.log(err);
    }
  }

  async updatesocketid(req, res) {
    let { socketId, doctorId } = req.body;
    try {
      await doctorModel.findOneAndUpdate(
        { _id: doctorId },
        { socketId: socketId }
      );
      const data1 = await doctorModel.findOne({ _id: doctorId });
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

  async updatetimeslot(req, res) {
    let {
      timeId,
      time,
      slot1,
      slot2,
      slot3,
      slot4,
      slot5,
      slot6,
      slot7,
      slot8,
      slot9,
      slot10,
      slot11,
      slot12,
    } = req.body;
    try {
      let updatetime = await doctortimeslotModel.findOneAndUpdate(
        { _id: timeId },
        {
          time,
          slot1,
          slot2,
          slot3,
          slot4,
          slot5,
          slot6,
          slot7,
          slot8,
          slot9,
          slot10,
          slot11,
          slot12,
        }
      );
      if (updatetime) {
        return res.json({ success: "Update Successfully" });
      }
    } catch (error) {
      console.log(error);
    }
  }

  async getdoctortimeslot(req, res) {
    let doctorId = req.params.id;
    let day = req.params.day;

    try {
      let doctortimeslot = await doctortimeslotModel.find({
        day: day,
        doctorId: doctorId,
      });
      if (doctortimeslot) {
        return res.json({ doctortimeslot: doctortimeslot });
      } else {
        return res.status(404).json({ error: "doctor timeslot didn't exist" });
      }
    } catch {
      return res.status(404).json({ error: "Something went wrong" });
    }
  }

  async updatedoctordetails(req, res) {
    let {
      doctorId,
      name,
      email,
      phoneNumber,
      profession,
      licenseno,
      regno,
      prooftype,
      specialisation,
      address,
      state,
      city,
      workplace,
      gender,
      qualification,
      experience,
      consultationmode,
    } = req.body;

    let file;
    let file2;
    if (req.files.length == 2) {
      file = req.files[0].filename;
      file2 = req.files[1].filename;
    } else if (req.files.length == 1) {
      if (req.files[0].fieldname == "profileimage") {
        file = req.files[0].filename;
        file2 = req.body.proof;
      } else {
        file = req.body.profileimage;
        file2 = req.files[1].filename;
      }
    } else {
      file = req.body.profileimage;
      file2 = req.body.proof;
    }

    if (
      !name |
      !email |
      !phoneNumber |
      !profession |
      !licenseno |
      !regno |
      !prooftype |
      !specialisation |
      !address |
      !state |
      !city |
      !workplace
    ) {
      return res.status(401).json({ error: "All filled must be required" });
    } else {
      try {
        await doctorModel
          .findOneAndUpdate(
            { _id: doctorId },
            {
              name,
              email,
              phoneNumber,
              profession,
              licenseno,
              regno,
              prooftype,
              profileimage: file,
              proof: file2,
              specialisation,
              address,
              state,
              city,
              workplace,
              gender,
              qualification,
              experience,
              consultationmode,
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

  async getdoctorprofile(req, res) {
    let doctorId = req.params.id;
    try {
      let doctorprofile = await doctorModel.findOne({ _id: doctorId });
      if (doctorprofile) {
        return res.json({ doctordetails: doctorprofile });
      } else {
        return res.status(404).json({ error: "doctor profile didn't exist" });
      }
    } catch {
      return res.status(404).json({ error: "Something went wrong" });
    }
  }

async getalldoctor(req, res) {
    try {
      let doctorprofile = await doctorModel.find({});
      if (doctorprofile) {
        return res.json({ doctors: doctorprofile });
      } else {
        return res.status(404).json({ error: "doctor profile didn't exist" });
      }
    } catch {
      return res.status(404).json({ error: "Something went wrong" });
    }
  }

  async updatebankdetails(req, res) {
    let { doctorId, bankname, accontno, accountholdername, bankcode } =
      req.body;

    if (!bankname | !accontno | !accountholdername | !bankcode) {
      return res.status(401).json({ error: "All filled must be required" });
    } else {
      try {
        await doctorModel.findOneAndUpdate(
          { _id: doctorId },
          {
            bankname,
            accontno,
            accountholdername,
            bankcode,
          }
        );
        let doctor = await doctorModel.findOne({ _id: doctorId });
        if (doctor) {
          return res.json({
            success: "Profile create successfully",
            profiledetails: doctor,
          });
        }
      } catch (err) {
        console.log(err);
      }
    }
  }

  async updatebankdetailsrequest(req, res) {
    let { doctorId, bankname, accontno, accountholdername, bankcode } =
      req.body;

    try {
      let newbankdetails = new bankdetailsModel({
        doctorId,
        bankname,
        accontno,
        accountholdername,
        bankcode,
      });
      let save = newbankdetails.save();

      if (save) {
        return res.json({ success: "Bank Details is update" });
      }
    } catch (error) {
      console.log(error);
    }
  }

  async getallnotapprovedbankdetails(req, res) {
    try {
      let bankdetails = await bankdetailsModel.aggregate([
        {
          $lookup: {
            from: "doctors",
            localField: "doctorId",
            foreignField: "_id",
            as: "doctors",
          },
        },
        {
          $match: {
            status: "notapproved",
          },
        },
        {
          $sort: {
            _id: -1,
          },
        },
      ]);

      if (bankdetails) {
        return res.json({ bankdetails: bankdetails });
      }
    } catch (error) {
      console.log(error);
    }
  }

  async postapprovebankdetails(req, res) {
    let id = req.params.id;
    try {
      let data = await bankdetailsModel.findOne({ _id: id });
      const data1 = await doctorModel.findOneAndUpdate(
        { _id: data.doctorId },
        {
          bankname: data.bankname,
          accontno: data.accontno,
          accountholdername: data.accountholdername,
          bankcode: data.bankcode,
        }
      );
      if (data1) {
        await bankdetailsModel.findByIdAndDelete({ _id: id });
        return res.json({ success: "Approved successfully" });
      }

      // const data2 = await  doctordetailModel.findOneAndUpdate({ doctorId: doctorId },{approvestatus:"approved"});
    } catch (error) {
      console.log(error);
    }
  }

  async postrejectbankdetails(req, res) {
    let id = req.params.id;
    try {
      await bankdetailsModel.findByIdAndDelete({ _id: id });
    } catch (error) {
      console.log(error);
    }
    s;
  }
  async updatefee(req, res) {
    let { doctorId, fees } = req.body;

    try {
      let newfeedetails = new feedetailsModel({
        doctorId,
        fees,
      });
      let save = newfeedetails.save();

      if (save) {
        return res.json({ success: "Fees Details is update" });
      }
    } catch (error) {
      console.log(error);
    }
  }

  async updatefeefirst(req, res) {
    let { doctorId, fees } = req.body;

    try {
      await doctorModel.findOneAndUpdate(
        { _id: doctorId },
        {
          fees,
        }
      );
      let doctor = await doctorModel.findOne({ _id: doctorId });
      if (doctor) {
        return res.json({
          success: "Profile create successfully",
          profiledetails: doctor,
        });
      }
      // let newfeedetails = new feedetailsModel({
      //   doctorId,
      //   audiofee,
      //   videofee,
      //   chatfee,
      //   homefee,
      // });
      // let save = newfeedetails.save();

      // if (save) {
      //   return res.json({ success: "Fees Details is update" });
      // }
    } catch (error) {
      console.log(error);
    }
  }

  async getallnotapprovedfeedetails(req, res) {
    try {
      let feedetails = await feedetailsModel.aggregate([
        {
          $lookup: {
            from: "doctors",
            localField: "doctorId",
            foreignField: "_id",
            as: "doctors",
          },
        },
        {
          $match: {
            status: "notapproved",
          },
        },
        {
          $sort: {
            _id: -1,
          },
        },
      ]);

      if (feedetails) {
        return res.json({ feedetails: feedetails });
      }
    } catch (error) {
      console.log(error);
    }
  }

  async postapprovefeedetails(req, res) {
    let id = req.params.id;
    try {
      let data = await feedetailsModel.findOne({ _id: id });
      const data1 = await doctorModel.findOneAndUpdate(
        { _id: data.doctorId },
        {
          fees: data.fees,
        }
      );
      const notifications = new notificationModel({
        doctorId: id,
        notificationtext: "Your Fee details Approved By Easzo Team",
        type: "fee",
      });
      let save = notifications.save();
      if (data1 && save) {
        await feedetailsModel.findByIdAndDelete({ _id: id });
        return res.json({ success: "Approved successfully" });
      }

      // const data2 = await  doctordetailModel.findOneAndUpdate({ doctorId: doctorId },{approvestatus:"approved"});
    } catch (error) {
      console.log(error);
    }
  }

  async postrejectfeedetails(req, res) {
    let id = req.params.id;
    try {
      await feedetailsModel.findByIdAndDelete({ _id: id });
    } catch (error) {
      console.log(error);
    }
  }

  async postapprovedoctor(req, res) {
    let doctorId = req.params.id;
    let { remark } = req.body;
    try {
        
      const data1 = await doctorModel.findOneAndUpdate(
        { _id: doctorId },
        {
          approvestatus: "approved",
          remark,
        }
      );
      
      const doctor = await doctorModel.findOne({ _id: doctorId })

      const notifications = new notificationModel({
        doctorId: doctorId,
        notificationtext:
          "Your Profile is Verified and Approved By Easzo, Welcome to Easzo Team",
        type: "others",
      });
      let save = notifications.save(); // const data2 = await  doctordetailModel.findOneAndUpdate({ doctorId: doctorId },{approvestatus:"approved"});
      if (data1 && save) {
          
          const key = "84f36c7a6cdc0b8dc70917650e20bba9efdf2bbe835fca29";
              const sid = "easzo1";
              const token = "21aa1ecb32951eb2081b3bcec67bf056810c2f1716fa12fc";
              const from = "08047092343";
              const to = doctor.phoneNumber;
              const body = `Dear  ${doctor.name},

              Your registration has been approved. You can now login to EASZO app and start your consultation.
               
              Team EASZO welcomes you aboard.	`;

              const formUrlEncoded = (x) =>
                Object.keys(x).reduce(
                  (p, c) => p + `&${c}=${encodeURIComponent(x[c])}`,
                  ""
                );

              const url =
                "https://" +
                key +
                ":" +
                token +
                "@api.exotel.in/v1/Accounts/" +
                sid +
                "/Sms/send.json";
              axios
                .post(
                  url,
                  formUrlEncoded({
                    From: from,
                    To: to,
                    Body: body,
                    DltEntityId: "1201163604055006072",
                    // DltTemplateId: "1207163782578671562",
                  }),
                  {
                    withCredentials: true,
                    headers: {
                      Accept: "application/x-www-form-urlencoded",
                      "Content-Type": "application/x-www-form-urlencoded",
                    },
                  }
                )

                .then(async (data) => {
                  console.log(`statusCode: ${data.statusCode}`);
                   return res.json({ success: "Approved successfully" });
                })
                .catch((err) => {
                  console.log(err);
                });
       
      }
    } catch (error) {
      console.log(error);
    }
  }

  async postpendingdoctor(req, res) {
    let doctorId = req.params.id;
    let { remark } = req.body;
    try {
      const data1 = await doctorModel.findOneAndUpdate(
        { _id: doctorId },
        { approvestatus: "pending", remark }
      );
      // const data2 = await  doctordetailModel.findOneAndUpdate({ doctorId: doctorId },{approvestatus:"approved"});
      if (data1) {
        return res.json({ success: "Details are pushed to pending list" });
      }
    } catch (error) {
      console.log(error);
    }
  }

  async postrejecteddoctor(req, res) {
    let doctorId = req.params.id;
    let { remark } = req.body;
    try {
      const data1 = await doctorModel.findOneAndUpdate(
        { _id: doctorId },
        { approvestatus: "rejected", remark }
      );
      if (data1) {
        return res.json({ success: "Rejected successfully" });
      }
    } catch (error) {
      console.log(error);
    }
  }

  async postblockdoctor(req, res) {
    let doctor = req.params.id;
    let { remark } = req.body;
    try {
      const data = await doctorModel.findOneAndUpdate(
        { _id: doctor },
        { blockstatus: true, remark }
      );
      if (!data) {
        return res.status(403).json({
          error: "Cannot able to find the doctor",
        });
      } else {
        return res.json({ success: "Blocked Successful" });
      }
    } catch (err) {
      console.log(err);
    }
  }

  async postunblockdoctor(req, res) {
    let doctor = req.params.id;
    let { remark } = req.body;
    try {
      const data = await doctorModel.findOneAndUpdate(
        { _id: doctor },
        { blockstatus: false, remark }
      );
      if (!data) {
        return res.status(403).json({
          error: "Cannot able to find the doctor",
        });
      } else {
        return res.json({ success: "Unblocked Successful" });
      }
    } catch (err) {
      console.log(err);
    }
  }
  async getapproveddoctor(req, res) {
    // let doctorId = req.params.id;
    try {
      let doctorprofile = await doctorModel.find({
        approvestatus: "approved",
      });
      if (doctorprofile) {
        return res.json({ doctordetails: doctorprofile });
      } else {
        return res.status(404).json({ error: "doctor profile didn't exist" });
      }
    } catch {
      return res.status(404).json({ error: "Something went wrong" });
    }
  }

  async getonlinepatientdoctor(req, res) {
    let { category, profession, consultationmode, specialization } = req.body;
    try {
      let doctorprofile = await doctorModel.find({
        category,
        profession,
        consultationmode,
        specialization,
        approvestatus: "approved",
      });
      if (doctorprofile) {
        return res.json({ doctordetails: doctorprofile });
      } else {
        return res.status(404).json({ error: "doctor profile didn't exist" });
      }
    } catch {
      return res.status(404).json({ error: "Something went wrong" });
    }
  }

  async getpatientnurse(req, res) {
    let { category, profession, specialization } = req.body;
    try {
      let doctorprofile = await doctorModel.find({
        category,
        profession,
        nursespecialisation: specialization,
        approvestatus: "approved",
      });
      if (doctorprofile) {
        return res.json({ doctordetails: doctorprofile });
      } else {
        return res.status(404).json({ error: "doctor profile didn't exist" });
      }
    } catch {
      return res.status(404).json({ error: "Something went wrong" });
    }
  }

  async getotherservice(req, res) {
    let { category, profession } = req.body;
    try {
      let doctorprofile = await doctorModel.find({
        category,
        profession,
        approvestatus: "approved",
      });
      if (doctorprofile) {
        return res.json({ doctordetails: doctorprofile });
      } else {
        return res.status(404).json({ error: "doctor profile didn't exist" });
      }
    } catch {
      return res.status(404).json({ error: "Something went wrong" });
    }
  }

  async getnotapproveddoctor(req, res) {
    // let doctorId = req.params.id;
    try {
      let doctorprofile = await doctorModel.find({
        approvestatus: "notapproved",
        // category: "Human Care",
        // profession: "Doctor",
      });
      if (doctorprofile) {
        return res.json({ doctordetails: doctorprofile });
      } else {
        return res.status(404).json({ error: "doctor profile didn't exist" });
      }
    } catch {
      return res.status(404).json({ error: "Something went wrong" });
    }
  }
  async getdoctor(req, res) {
    let doctorId = req.params.id;
    try {
      let doctorprofile = await doctorModel.findOne({ _id: doctorId });
      if (doctorprofile) {
        return res.json({ doctordetails: doctorprofile });
      } else {
        return res.status(404).json({ error: "doctor profile didn't exist" });
      }
    } catch {
      return res.status(404).json({ error: "Something went wrong" });
    }
  }

  async getallpendingdoctor(req, res) {
    try {
      let doctor = await doctorModel.find({ approvestatus: "pending" });
      if (doctor) {
        return res.json({ doctors: doctor });
      } else {
        return res.status(404).json({ error: " Doctor didn't exist" });
      }
    } catch {
      return res.status(404).json({ error: "Something went wrong" });
    }
  }

  async getallrejecteddoctor(req, res) {
    try {
      let doctor = await doctorModel.find({ approvestatus: "rejected" });
      if (doctor) {
        return res.json({ doctors: doctor });
      } else {
        return res.status(404).json({ error: " Doctor didn't exist" });
      }
    } catch {
      return res.status(404).json({ error: "Something went wrong" });
    }
  }

  async getallblockeddoctor(req, res) {
    try {
      let doctor = await doctorModel.find({ blockstatus: true });
      if (doctor) {
        return res.json({ doctors: doctor });
      } else {
        return res.status(404).json({ error: " Doctor didn't exist" });
      }
    } catch {
      return res.status(404).json({ error: "Something went wrong" });
    }
  }

  async getallonlinedoctor(req, res) {
    try {
      let doctor = await doctorModel.find({ status: "online" });
      if (doctor) {
        return res.json({ doctors: doctor });
      } else {
        return res.status(404).json({ error: " Doctor didn't exist" });
      }
    } catch {
      return res.status(404).json({ error: "Something went wrong" });
    }
  }

  async getallactivedoctor(req, res) {
    try {
      let doctor = await doctorModel.find({ status: "online" });
      if (doctor) {
        return res.json({ doctors: doctor });
      } else {
        return res.status(404).json({ error: " Doctor didn't exist" });
      }
    } catch {
      return res.status(404).json({ error: "Something went wrong" });
    }
  }

  async getallinactivedoctor(req, res) {
    try {
      let doctor = await doctorModel.find({ status: "offline" });
      if (doctor) {
        return res.json({ doctors: doctor });
      } else {
        return res.status(404).json({ error: " Doctor didn't exist" });
      }
    } catch {
      return res.status(404).json({ error: "Something went wrong" });
    }
  }

  async postdoctorcontact(req, res) {
    let { doctorId, name, email, message, team } = req.body;

    try {
      if (!name | !email | !message) {
        return res.status(401).json({ error: "All filled must be required" });
      } else {
        let contact = new doctorscontactModel({
          doctorId,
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

  async getdoctorcontact(req, res) {
    try {
      let doctor = await doctorscontactModel.find({});
      if (doctor) {
        return res.json({ doctors: doctor });
      } else {
        return res.status(404).json({ error: " Doctor didn't exist" });
      }
    } catch {
      return res.status(404).json({ error: "Something went wrong" });
    }
  }
  
  
   async assigndoctorcontact(req, res) {
       let id = req.params.id
    try {
      let doctor = await doctorscontactModel.findOneAndUpdate({_id: id},{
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
  
  

  async getdoctorunseennotification(req, res) {
    let id = req.params.id;
    try {
      let doctor = await notificationModel
        .find({ doctorId: id, status: "unseen" })
        .count({});
      if (doctor) {
        return res.json({ doctors: doctor });
      } else {
        return res.status(500).json({ error: "no notifiction" });
      }
    } catch {
      return res.status(500).json({ error: "Something went wrong" });
    }
  }

  async getdoctornotification(req, res) {
    let id = req.params.id;
    try {
      let doctor = await notificationModel.find({ doctorId: id });
      if (doctor) {
        return res.json({ doctors: doctor });
      } else {
        return res.status(404).json({ error: "no notifiction" });
      }
    } catch {
      return res.status(404).json({ error: "Something went wrong" });
    }
  }

  async postdoctorseennotification(req, res) {
    let id = req.params.id;
    try {
      let doctor = await notificationModel.updateMany(
        {
          doctorId: id,
        },
        {
          $set: {
            status: "seen",
          },
        },
        {
          multi: true,
        }
      );
      if (doctor) {
        return res.json({ doctors: doctor });
      } else {
        return res.status(404).json({ error: "no notifiction" });
      }
    } catch {
      return res.status(404).json({ error: "Something went wrong" });
    }
  }

  async getpatientdoctorslot(req, res) {
    let doctorId = req.params.id;
    try {
      let slot = await doctorModel.aggregate([
        {
          $lookup: {
            from: "doctorslots",
            localField: "_id",
            foreignField: "doctorId",
            as: "doctorslots",
          },
        },
        {
          $match: {
            _id: new ObjectId(doctorId),
          },
        },
      ]);
      if (slot) {
        return res.json({ slot: slot });
      } else {
        return res.status(500).json({ error: "Slot not there" });
      }
    } catch {
      return res.status(500).json({ error: "Something went wrong" });
    }
  }

  async getonlinepatientdoctor(req, res) {
    let { category, profession, consultationmode, specialisation } = req.body;
    try {
      // Build query dynamically - only include filters that are provided
      let query = {
        approvestatus: "approved",
      };
      
      if (category) query.category = category;
      if (profession) query.profession = profession;
      if (consultationmode) query.consultationmode = consultationmode;
      if (specialisation) query.specialisation = specialisation;
      
      let doctorprofile = await doctorModel.find(query);
      
      if (doctorprofile && doctorprofile.length > 0) {
        return res.json({ doctordetails: doctorprofile });
      } else {
        return res.json({ doctordetails: [] }); // Return empty array instead of error
      }
    } catch (err) {
      console.error("Error fetching doctors:", err);
      return res.status(500).json({ error: "Something went wrong", details: err.message });
    }
  }
async getonlinepatientsosdoctor(req, res) {
    let {  category, profession, consultationmode, specialisation } = req.body;
    try {
      let doctorprofile = await doctorModel.aggregate([
        {
          $lookup: {
            from: "doctorslots",
            localField: "_id",
            foreignField: "doctorId",
            as: "doctorslots",
          },
        },
        {
          $match: {
            category:  category,
            profession:  profession,
            consultationmode:  consultationmode,
            specialisation:  specialisation,
            approvestatus: "approved",
          },
        },
      ]);
    //   .find({
    //     category,
    //     profession,
    //     consultationmode,
    //     specialisation,
    //     approvestatus: "approved",
    //   });
      if (doctorprofile) {
        return res.json({ doctordetails: doctorprofile });
      } else {
        return res.status(404).json({ error: "doctor profile didn't exist" });
      }
    } catch {
      return res.status(404).json({ error: "Something went wrong" });
    }
  }
  async getpatientnurse(req, res) {
    let { category, profession, specialization } = req.body;
    try {
      let doctorprofile = await doctorModel.find({
        category,
        profession,
        nursespecialisation: specialization,
        approvestatus: "approved",
      });
      if (doctorprofile) {
        return res.json({ doctordetails: doctorprofile });
      } else {
        return res.status(404).json({ error: "doctor profile didn't exist" });
      }
    } catch {
      return res.status(404).json({ error: "Something went wrong" });
    }
  }

  async getotherservice(req, res) {
    let { category, profession } = req.body;
    try {
      let doctorprofile = await doctorModel.find({
        category,
        profession,
        approvestatus: "approved",
      });
      if (doctorprofile) {
        return res.json({ doctordetails: doctorprofile });
      } else {
        return res.status(404).json({ error: "doctor profile didn't exist" });
      }
    } catch {
      return res.status(404).json({ error: "Something went wrong" });
    }
  }
  
  async doctorstatus(req,res){
      let  id  = req.params.id;
      let { doctorstatus } = req.body;
      try{
          await doctorModel.findOneAndUpdate({_id: id}, {status : doctorstatus})
          .then((data)=> {
              return res.json({Success: "Status Changed Successfully", data: data})
          })
          .catch((err)=>{
              console.log(err);
              return res.status(500).json({error: "Something Went Wrong"})
          })
          console.log(id, doctorstatus);
            // if(status){
            //     return res.json({Success: "Status Changed Successfully"})
            // }
            // else{
                
            // }
          
      }catch{
          return res.status(404).json({error: "something went wrong"})
      }
  }
}

const doctorController = new Doctor();
module.exports = doctorController;
