const prescriptionModel = require("../../models/doctormodels/prescription");
const mongoose = require("mongoose");
const { ObjectId } = mongoose.Types.ObjectId;

class Prescription {
  async postaddprescription(req, res) {
    let { patientId, doctorId, conslutationId,evening,afternoon, morning, medicines, summary, datetime } =
      req.body;

    if (
      !patientId |
      !doctorId |
      !conslutationId |
      !medicines |
      !datetime |
      !summary
    ) {
      return res.status(401).json({ error: "All filled must be required" });
    } else {
      try {
        let newprescription = new prescriptionModel({
          patientId,
          doctorId,
          conslutationId,
          summary,
          medicines,
          datetime,
           morning,
          evening,
          afternoon
        });
        let save = newprescription.save();
        if (save) {
          return res.json({ success: "Prescription create successfully" });
        }
      } catch (error) {
        console.log(err);
      }
    }
  }

  async getpatientprescription(req, res) {
    let patientId = req.params.id;
    try {
      let prescription = await prescriptionModel.aggregate([
        {
          $lookup: {
            from: "consultations",
            localField: "conslutationId",
            foreignField: "_id",
            as: "consultation",
          },
        },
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
            from: "patientaddresses",
            localField: "patientId",
            foreignField: "patientId",
            as: "patientaddress",
          },
        },
        {
          $lookup: {
            from: "doctordetails",
            localField: "doctorId",
            foreignField: "doctorId",
            as: "doctordetails",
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

      if (prescription) {
        return res.json({ prescription: prescription });
      }
    } catch (error) {
      console.log(error);
    }
  }

  async getdoctorprescription(req, res) {
    let doctorId = req.params.id;
    try {
      let prescription = await prescriptionModel.aggregate([
        {
          $lookup: {
            from: "patients",
            localField: "patientId",
            foreignField: "_id",
            as: "patients",
          },
        },
        {
          $lookup: {
            from: "patientdetails",
            localField: "patientId",
            foreignField: "patientId",
            as: "patientdetails",
          },
        },
        {
          $lookup: {
            from: "patientaddresses",
            localField: "patientId",
            foreignField: "patientId",
            as: "patientaddress",
          },
        },
        {
          $lookup: {
            from: "consultations",
            localField: "conslutationId",
            foreignField: "_id",
            as: "consultation",
          },
        },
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
            from: "doctordetails",
            localField: "doctorId",
            foreignField: "doctorId",
            as: "doctordetails",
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

      if (prescription) {
        return res.json({ prescription: prescription });
      }
    } catch (error) {
      console.log(error);
    }
  }
  
  async getallpatientprescription(req, res) {
    // let patientId = req.params.id;
    try {
      let prescription = await prescriptionModel.aggregate([
        {
          $lookup: {
            from: "consultations",
            localField: "conslutationId",
            foreignField: "_id",
            as: "consultation",
          },
        },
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
            from: "patientaddresses",
            localField: "patientId",
            foreignField: "patientId",
            as: "patientaddress",
          },
        },
        {
          $lookup: {
            from: "doctordetails",
            localField: "doctorId",
            foreignField: "doctorId",
            as: "doctordetails",
          },
        },
        // {
        //   $match: {
        //     patientId: new ObjectId(patientId),
        //   },
        // },
        {
          $sort: {
            _id: -1,
          },
        },
      ]);

      if (prescription) {
        return res.json({ prescription: prescription });
      }
    } catch (error) {
      console.log(error);
    }
  }
}

const prescriptionController = new Prescription();
module.exports = prescriptionController;
