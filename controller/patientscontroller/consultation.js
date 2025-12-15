const patientModel = require("../../models/patientmodels/patients");
const doctorModel = require("../../models/doctormodels/doctors");
const consultationModel = require("../../models/patientmodels/consultation");
const mongoose = require("mongoose");
const ObjectId = mongoose.Types.ObjectId;
const axios = require("axios");
const moment = require("moment");

class Consultation {
  // postvideocall(req,res){
  //     const users={};
  //     io.on('connection', socket => {
  //         console.log("connected");
  //         //generate username against a socket connection and store it
  //         const userid=username.generateUsername('-')
  //         if(!users[userid]){
  //             users[userid] = socket.id
  //         }
  //         //send back username
  //         socket.emit('yourID', userid)
  //         io.sockets.emit('allUsers', users)
  //         console.log(userid);
  //         console.log(users);
  //         socket.on('disconnect', ()=>{
  //             delete users[userid]
  //         })

  //         socket.on('callUser', (data)=>{
  //             io.to(users[data.userToCall]).emit('hey', {signal: data.signalData, from: data.from})
  //         })

  //         socket.on('acceptCall', (data)=>{
  //             io.to(users[data.to]).emit('callAccepted', data.signal)
  //         })

  //         socket.on('close', (data)=>{
  //             io.to(users[data.to]).emit('close')
  //         })

  //         socket.on('rejected', (data)=>{
  //             io.to(users[data.to]).emit('rejected')
  //         })
  //     })

  // }

  async postaddconsultation(req, res) {
    let {
      patientId,
      doctorId,
      familymemberId,
      transactionId,
      name,
      age,
      priorityofconsultation,
      timeslot,
      date,
      pettype,
      consultationtype,
      patienttype,
      paymentmethod,
      reason,
      phonenumber,
      bookingdatetime,
      fee,
      day,
      daymode,
      address,
      doctorname,
      doctornumber,
      packagename,
      packagelist,
      packageprice,
      location,
      lat,
      long
    } = req.body;

    if (!patientId | !doctorId) {
      return res.status(401).json({ error: "All filled must be required" });
    } else {
      try {
        let newConsultation = new consultationModel({
          patientId,
          doctorId,
          familymemberId,
          transactionId,
          name,
          age,
          priorityofconsultation,
          timeslot,
          date,
          consultationtype,
          patienttype,
          paymentmethod,
          reason,
          bookingdatetime,
          pettype,
          fee,
          day,
          daymode,
          address,
          phonenumber,
          doctorname,
          doctornumber,
          packagename,
          packagelist,
          packageprice,
          location,
          lat,
          long
        });
        console.log(patientId, doctorId);
        const key = "84f36c7a6cdc0b8dc70917650e20bba9efdf2bbe835fca29";
        const sid = "easzo1";
        const token = "21aa1ecb32951eb2081b3bcec67bf056810c2f1716fa12fc";
        const from = "08047092343";
        const to = phonenumber;
        const body = `Dear EASZO member,

        Thanks for choosing EASZO Healthcare. Your consultation
         with Dr. ${doctorname} has been successfully booked for
          ${reason} at ${bookingdatetime}.
           Your Booking ID is {#var#} , Please be available 10 mins before the consultation time.`;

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
            let save = newConsultation.save();
            if (save) {
              const key = "84f36c7a6cdc0b8dc70917650e20bba9efdf2bbe835fca29";
              const sid = "easzo1";
              const token = "21aa1ecb32951eb2081b3bcec67bf056810c2f1716fa12fc";
              const from = "08047092343";
              const to = doctornumber;
              const body = `You have an appointment booked for ${reason}, at ${bookingdatetime}.
         Kindly approve and ensure your availability for the consultation.

        Regards,
        Team EASZO`;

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
              axios.post(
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
              );

              return res.json({ data: newConsultation });
            }
          })
          .catch((err) => {
            console.log(err);
          });
      } catch (err) {
        console.log(err);
      }
    }
  }

  // async getpatientconsultation(req, res){
  //     let  patientId  = req.params.id;
  //     try{
  //         let patientconsultation = await consultationModel.find({patientId: patientId});
  //         if(patientconsultation){
  //         return res.json({patientconsultation : patientconsultation});
  //         }else{
  //             return res.status(404).json({error: "Patient consultation didn't exist"});
  //         }
  //     }catch{
  //         return res.status(404).json({error: "Something went wrong"});
  //     }
  // }

  async getupcomingdoctorconsultation(req, res) {
    let doctorId = req.params.id;
    try {
      let acceptedconsultation = await consultationModel.aggregate([
        {
          $lookup: {
            from: "patients",
            localField: "patientId",
            foreignField: "_id",
            as: "patient",
          },
        },
        {
          $match: {
            status: "accepted",
          },
        },
        {
          $match: {
            doctorId: new ObjectId(doctorId),
          },
        },
        {
          $sort: {
            _id: -1,
          },
        },
      ]);
      if (acceptedconsultation) {
        return res.json({ acceptedconsultation: acceptedconsultation });
      } else {
        return res
          .status(404)
          .json({ error: "doctor consultation didn't exist" });
      }
    } catch {
      return res.status(404).json({ error: "Something went wrong" });
    }
  }

  async getupcomingpatientconsultation(req, res) {
    let patientId = req.params.id;
    try {
      let acceptedconsultation = await consultationModel.aggregate([
        {
          $lookup: {
            from: "doctors",
            localField: "doctorId",
            foreignField: "_id",
            as: "doctor",
          },
        },
        {
          $match: {
            status: "accepted",
          },
        },
        {
          $match: {
            patientId: new ObjectId(patientId),
          },
        },
        {
          $sort: {
            _id: -1,
          },
        },
      ]);
      if (acceptedconsultation) {
        return res.json({ acceptedconsultation: acceptedconsultation });
      } else {
        return res
          .status(404)
          .json({ error: "doctor consultation didn't exist" });
      }
    } catch {
      return res.status(404).json({ error: "Something went wrong" });
    }
  }

  async getdoctorconsultation(req, res) {
    let id = req.params.id;
    try {
      let pendingconsultation = await consultationModel.aggregate([
        {
          $lookup: {
            from: "patients",
            localField: "patientId",
            foreignField: "_id",
            as: "patient",
          },
        },
        {
          $match: {
            status: "pending",
          },
        },
        {
          $match: {
            doctorId: new ObjectId(id),
          },
        },
        {
          $sort: {
            _id: -1,
          },
        },
      ]);
      let completedconsultation = await consultationModel.aggregate([
        {
          $lookup: {
            from: "patients",
            localField: "patientId",
            foreignField: "_id",
            as: "patient",
          },
        },
        {
          $match: {
            status: "completed",
          },
        },
        {
          $match: {
            doctorId: new ObjectId(id),
          },
        },
        {
          $sort: {
            _id: -1,
          },
        },
      ]);
      let acceptedconsultation = await consultationModel.aggregate([
        {
          $lookup: {
            from: "patients",
            localField: "patientId",
            foreignField: "_id",
            as: "patient",
          },
        },
        {
          $match: {
            status: "accepted",
          },
        },
        {
          $match: {
            doctorId: new ObjectId(id),
          },
        },
        {
          $sort: {
            _id: -1,
          },
        },
      ]);
      let cancelledconsultation = await consultationModel.aggregate([
        {
          $lookup: {
            from: "patients",
            localField: "patientId",
            foreignField: "_id",
            as: "patient",
          },
        },
        {
          $match: {
            status: "cancelled",
          },
        },
        {
          $match: {
            doctorId: new ObjectId(id),
          },
        },
        {
          $sort: {
            _id: -1,
          },
        },
      ]);
      if (
        pendingconsultation ||
        completedconsultation ||
        acceptedconsultation ||
        cancelledconsultation
      ) {
        return res.json({
          pendingconsultation: pendingconsultation,
          completedconsultation: completedconsultation,
          acceptedconsultation: acceptedconsultation,
          cancelledconsultation: cancelledconsultation,
        });
      } else {
        return res
          .status(404)
          .json({ error: "doctor consultation didn't exist" });
      }
    } catch {
      return res.status(500).json({ error: "Something went wrong" });
    }
  }

  async postacceptconsultation(req, res) {
    let bookingid = req.params.id;
    try {
      const data = await consultationModel.findOneAndUpdate(
        { _id: bookingid },
        { status: "accepted" }
      );
      if (!data) {
        return res.status(403).json({
          error: "Cannot able to find the consultation",
        });
      } else {
        return res.json({ success: "Accepted Successfully" });
      }
    } catch (err) {
      console.log(err);
    }
  }

  async postcancelconsultation(req, res) {
    let bookingid = req.params.id;
    try {
      const data = await consultationModel.findOneAndUpdate(
        { _id: bookingid },
        { status: "cancelled" }
      );
      if (!data) {
        return res.status(403).json({
          error: "Cannot able to find the consultation",
        });
      } else {
        const key = "84f36c7a6cdc0b8dc70917650e20bba9efdf2bbe835fca29";
        const sid = "easzo1";
        const token = "21aa1ecb32951eb2081b3bcec67bf056810c2f1716fa12fc";
        const from = "08047092343";
        const to = phoneNumber;
        const body = `We regret to inform you that your appointment with {#var#} has been cancelled due to your unavailability.

        Please click here {#var#} to book another appointment and help us serve you best.
        
        Regards
        EASZO-Your trusted healthcare companion.`;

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
        axios.post(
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
        );
        console.log(`statusCode: ${data.statusCode}`);
        return res.json({ success: "cancelled Successful" });
      }
    } catch (err) {
      console.log(err);
    }
  }

  async postcompleteconsultation(req, res) {
    let bookingid = req.params.id;
    try {
      const data = await consultationModel.findOneAndUpdate(
        { _id: bookingid },
        { status: "completed" }
      );
      if (!data) {
        return res.status(403).json({
          error: "Cannot able to find the consultation",
        });
      } else {
        return res.json({ success: "completed Successful" });
      }
    } catch (err) {
      console.log(err);
    }
  }

  async posthomeonthewayconsultation(req, res) {
    let bookingid = req.params.id;
    try {
      const data = await consultationModel.findOneAndUpdate(
        { _id: bookingid },
        { homestatus: "ontheway" }
      );
      if (!data) {
        return res.status(403).json({
          error: "Cannot able to find the consultation",
        });
      } else {
        return res.json({ success: "updated Successful" });
      }
    } catch (err) {
      console.log(err);
    }
  }

  async posthomereachedconsultation(req, res) {
    let bookingid = req.params.id;
    try {
      const data = await consultationModel.findOneAndUpdate(
        { _id: bookingid },
        { homestatus: "reached" }
      );
      if (!data) {
        return res.status(403).json({
          error: "Cannot able to find the consultation",
        });
      } else {
        return res.json({ success: "updated Successful" });
      }
    } catch (err) {
      console.log(err);
    }
  }

  async posthomecompletedconsultation(req, res) {
    let bookingid = req.params.id;
    try {
      const data = await consultationModel.findOneAndUpdate(
        { _id: bookingid },
        { homestatus: "completed", status: "completed" }
      );
      if (!data) {
        return res.status(403).json({
          error: "Cannot able to find the consultation",
        });
      } else {
        return res.json({ success: "Completed Successful" });
      }
    } catch (err) {
      console.log(err);
    }
  }

  async getpatientconsultation(req, res) {
    let patientId = req.params.id;
    try {
      let pendingconsultation = await consultationModel.aggregate([
        {
          $lookup: {
            from: "doctors",
            localField: "doctorId",
            foreignField: "_id",
            as: "doctor",
          },
        },
        {
          $match: {
            status: "pending",
          },
        },
        {
          $match: {
            patientId: new ObjectId(patientId),
          },
        },
        {
          $sort: {
            _id: -1,
          },
        },
      ]);
      let completedconsultation = await consultationModel.aggregate([
        {
          $lookup: {
            from: "doctors",
            localField: "doctorId",
            foreignField: "_id",
            as: "doctor",
          },
        },
        {
          $match: {
            status: "completed",
          },
        },
        {
          $match: {
            patientId: new ObjectId(patientId),
          },
        },
        {
          $sort: {
            _id: -1,
          },
        },
      ]);
      let acceptedconsultation = await consultationModel.aggregate([
        {
          $lookup: {
            from: "doctors",
            localField: "doctorId",
            foreignField: "_id",
            as: "doctor",
          },
        },
        {
          $match: {
            status: "accepted",
          },
        },
        {
          $match: {
            patientId: new ObjectId(patientId),
          },
        },
        {
          $sort: {
            _id: -1,
          },
        },
      ]);

      let cancelledconsultation = await consultationModel.aggregate([
        {
          $lookup: {
            from: "doctors",
            localField: "doctorId",
            foreignField: "_id",
            as: "doctor",
          },
        },
        {
          $match: {
            status: "cancelled",
          },
        },
        {
          $match: {
            patientId: new ObjectId(patientId),
          },
        },
        {
          $sort: {
            _id: -1,
          },
        },
      ]);

      let allconsultation = await consultationModel.aggregate([
        {
          $lookup: {
            from: "doctors",
            localField: "doctorId",
            foreignField: "_id",
            as: "doctor",
          },
        },

        {
          $match: {
            patientId: new ObjectId(patientId),
          },
        },
        {
          $sort: {
            _id: -1,
          },
        },
      ]);
      if (
        pendingconsultation ||
        completedconsultation ||
        acceptedconsultation ||
        cancelledconsultation ||
        allconsultation
      ) {
        return res.json({
          pendingconsultation: pendingconsultation,
          completedconsultation: completedconsultation,
          acceptedconsultation: acceptedconsultation,
          cancelledconsultation: cancelledconsultation,
          allconsultation: allconsultation,
        });
      } else {
        return res
          .status(404)
          .json({ error: "patient consultation didn't exist" });
      }
    } catch {
      return res.status(404).json({ error: "Something went wrong" });
    }
  }

  async getpendingconsultation(req, res) {
    try {
      let pendingconsultation = await consultationModel.aggregate([
        {
          $lookup: {
            from: "doctors",
            localField: "doctorId",
            foreignField: "_id",
            as: "doctor",
          },
        },
        {
          $lookup: {
            from: "patients",
            localField: "patientId",
            foreignField: "_id",
            as: "patient",
          },
        },
        {
          $match: {
            status: "pending",
          },
        },
        {
          $sort: {
            _id: -1,
          },
        },
      ]);
      if (pendingconsultation) {
        return res.json({ pendingconsultations: pendingconsultation });
      } else {
        return res
          .status(404)
          .json({ error: "patient consultation didn't exist" });
      }
    } catch {
      return res.status(404).json({ error: "Something went wrong" });
    }
  }

  // async getpendingconsultation(req, res) {
  //   try {
  //     let pendingconsultation = await consultationModel.aggregate([
  //       {
  //         $lookup: {
  //           from: "doctors",
  //           localField: "doctorId",
  //           foreignField: "_id",
  //           as: "doctor",
  //         },
  //       },
  //       {
  //         $lookup: {
  //           from: "patients",
  //           localField: "patientId",
  //           foreignField: "_id",
  //           as: "patient",
  //         },
  //       },
  //       {
  //         $match: {
  //           status: "pending",
  //         },
  //       },
  //       {
  //         $sort: {
  //           _id: -1,
  //         },
  //       },
  //     ]);
  //     if (pendingconsultation) {
  //       return res.json({ pendingconsultation: pendingconsultation });
  //     } else {
  //       return res
  //         .status(404)
  //         .json({ error: "patient consultation didn't exist" });
  //     }
  //   } catch {
  //     return res.status(404).json({ error: "Something went wrong" });
  //   }
  // }

  async getacceptedconsultation(req, res) {
    try {
      let acceptedconsultation = await consultationModel.aggregate([
        {
          $lookup: {
            from: "doctors",
            localField: "doctorId",
            foreignField: "_id",
            as: "doctor",
          },
        },
        {
          $lookup: {
            from: "patients",
            localField: "patientId",
            foreignField: "_id",
            as: "patient",
          },
        },
        {
          $match: {
            status: "accepted",
          },
        },
        {
          $sort: {
            _id: -1,
          },
        },
      ]);
      if (acceptedconsultation) {
        return res.json({ acceptedconsultation: acceptedconsultation });
      } else {
        return res
          .status(404)
          .json({ error: "patient consultation didn't exist" });
      }
    } catch {
      return res.status(404).json({ error: "Something went wrong" });
    }
  }

  async getcompletedconsultation(req, res) {
    try {
      let completedconsultation = await consultationModel.aggregate([
        {
          $lookup: {
            from: "doctors",
            localField: "doctorId",
            foreignField: "_id",
            as: "doctor",
          },
        },
        {
          $lookup: {
            from: "patients",
            localField: "patientId",
            foreignField: "_id",
            as: "patient",
          },
        },
        {
          $match: {
            status: "completed",
          },
        },
        {
          $sort: {
            _id: -1,
          },
        },
      ]);
      if (completedconsultation) {
        return res.json({ completedconsultation: completedconsultation });
      } else {
        return res
          .status(404)
          .json({ error: "patient consultation didn't exist" });
      }
    } catch {
      return res.status(404).json({ error: "Something went wrong" });
    }
  }

  async getcancelledconsultation(req, res) {
    try {
      let cancelledconsultation = await consultationModel.aggregate([
        {
          $lookup: {
            from: "doctors",
            localField: "doctorId",
            foreignField: "_id",
            as: "doctor",
          },
        },
        {
          $lookup: {
            from: "patients",
            localField: "patientId",
            foreignField: "_id",
            as: "patient",
          },
        },
        {
          $match: {
            status: "cancelled",
          },
        },
        {
          $sort: {
            _id: -1,
          },
        },
      ]);
      if (cancelledconsultation) {
        return res.json({ cancelledconsultation: cancelledconsultation });
      } else {
        return res
          .status(404)
          .json({ error: "patient consultation didn't exist" });
      }
    } catch {
      return res.status(404).json({ error: "Something went wrong" });
    }
  }

  async getconsultationmetrix(req, res) {
    let id = req.params.id;
    try {
      let pendingconsultation = await consultationModel
        .find({
          doctorId: id,
          status: "pending",
        })
        .count({});
      let acceptedconsultation = await consultationModel
        .find({
          doctorId: id,
          status: "accepted",
        })
        .count({});
      let cancelledconsultation = await consultationModel
        .find({
          doctorId: id,
          status: "cancelled",
        })
        .count({});
      let completedconsultation = await consultationModel
        .find({
          doctorId: id,
          status: "completed",
        })
        .count({});
      let totalconsultation = await consultationModel
        .find({
          doctorId: id,
        })
        .count({});

      if (
        pendingconsultation ||
        acceptedconsultation ||
        cancelledconsultation ||
        completedconsultation ||
        totalconsultation
      ) {
        return res.json({
          pendingconsultation: pendingconsultation,
          acceptedconsultation: acceptedconsultation,
          cancelledconsultation: cancelledconsultation,
          completedconsultation: completedconsultation,
          totalconsultation: totalconsultation,
        });
      } else {
        return res.status(404).json({ error: "Not able to fetch" });
      }
    } catch {
      return res.status(500).json({ error: "Something went wrong" });
    }
  }
  async getdailyconsultationmetrix(req, res) {
    let id = req.params.id;
    try {
      let pendingconsultation = await consultationModel
        .find({
          doctorId: id,
          status: "pending",
          date: moment().format("DD/MM/YYYY"),
        })
        .count({});
      let acceptedconsultation = await consultationModel
        .find({
          doctorId: id,
          status: "accepted",
          date: moment().format("DD/MM/YYYY"),
        })
        .count({});
      let cancelledconsultation = await consultationModel
        .find({
          doctorId: id,
          status: "cancelled",
          date: moment().format("DD/MM/YYYY"),
        })
        .count({});
      let completedconsultation = await consultationModel
        .find({
          doctorId: id,
          status: "completed",
          date: moment().format("DD/MM/YYYY"),
        })
        .count({});
      let totalconsultation = await consultationModel
        .find({
          doctorId: id,
          date: moment().format("DD/MM/YYYY"),
        })
        .count({});

      if (
        pendingconsultation ||
        acceptedconsultation ||
        cancelledconsultation ||
        completedconsultation ||
        totalconsultation
      ) {
        return res.json({
          pendingconsultation: pendingconsultation,
          acceptedconsultation: acceptedconsultation,
          cancelledconsultation: cancelledconsultation,
          completedconsultation: completedconsultation,
          totalconsultation: totalconsultation,
        });
      } else {
        return res.status(404).json({ error: "Not able to fetch" });
      }
    } catch {
      return res.status(500).json({ error: "Something went wrong" });
    }
  }
  async getweeklyconsultationmetrix(req, res) {
    let id = req.params.id;
    let arr =[];
   for (let i = 0; i <= 6; i++) {
    let startOfWeek = moment().day(i).format();
    let final = moment(startOfWeek).format("DD/MM/YYYY");
    console.log(final);
    arr.push(final);
  }
   
   console.log(arr);
    try {
      let pendingconsultation = await consultationModel
        .find({
          doctorId: id,
          status: "pending",
              date: { "$in": arr},
        })
        .count({});
      let acceptedconsultation = await consultationModel
        .find({
          doctorId: id,
          status: "accepted",
           date: { "$in": arr},
        })
        .count({});
      let cancelledconsultation = await consultationModel
        .find({
          doctorId: id,
          status: "cancelled",
           date: { "$in": arr},
        })
        .count({});
      let completedconsultation = await consultationModel
        .find({
          doctorId: id,
          status: "completed",
          date: { "$in": arr},
        })
        .count({});
      let totalconsultation = await consultationModel
        .find({
          doctorId: id,
          date: { "$in": arr},
        })
        .count({});

      if (
        pendingconsultation ||
        acceptedconsultation ||
        cancelledconsultation ||
        completedconsultation ||
        totalconsultation
      ) {
        return res.json({
          pendingconsultation: pendingconsultation,
          acceptedconsultation: acceptedconsultation,
          cancelledconsultation: cancelledconsultation,
          completedconsultation: completedconsultation,
          totalconsultation: totalconsultation,
        });
      } else {
        return res.status(404).json({ error: "Not able to fetch" });
      }
    } catch {
      return res.status(500).json({ error: "Something went wrong" });
    }
  }
  
  async getmonthlyconsultationmetrix(req, res) {
    let id = req.params.id;
     var getDaysOfMonth = function (year, month) {
    var monthDate = moment(year + "-" + month, "YYYY-MM");
    var daysInMonth = monthDate.daysInMonth();
    var arrDays = [];

    while (daysInMonth) {
      var current = moment().date(daysInMonth);
      arrDays.push(current.format("DD/MM/YYYY"));
      daysInMonth--;
    }

    return arrDays;
  };

  var dateList = getDaysOfMonth(moment().year(), moment().month() + 1);
  console.log(dateList);
  
    try {
      let pendingconsultation = await consultationModel
        .find({
          doctorId: id,
          status: "pending",
          date: { "$in": dateList},
        })
        .count({});
      let acceptedconsultation = await consultationModel
        .find({
          doctorId: id,
          status: "accepted",
          date: { "$in": dateList},
        })
        .count({});
      let cancelledconsultation = await consultationModel
        .find({
          doctorId: id,
          status: "cancelled",
          date: { "$in": dateList},
        })
        .count({});
      let completedconsultation = await consultationModel
        .find({
          doctorId: id,
          status: "completed",
          date: { "$in": dateList},
        })
        .count({});
      let totalconsultation = await consultationModel
        .find({
          doctorId: id,
          date: { "$in": dateList},
        })
        .count({});

      if (
        pendingconsultation ||
        acceptedconsultation ||
        cancelledconsultation ||
        completedconsultation ||
        totalconsultation
      ) {
        return res.json({
          pendingconsultation: pendingconsultation,
          acceptedconsultation: acceptedconsultation,
          cancelledconsultation: cancelledconsultation,
          completedconsultation: completedconsultation,
          totalconsultation: totalconsultation,
        });
      } else {
        return res.status(404).json({ error: "Not able to fetch" });
      }
    } catch {
      return res.status(500).json({ error: "Something went wrong" });
    }
  }
}

const consultationController = new Consultation();
module.exports = consultationController;
