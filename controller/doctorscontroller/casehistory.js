const casehistoryModel = require("../../models/doctormodels/casehistory");
const mongoose = require("mongoose");
const { ObjectId } = mongoose.Types.ObjectId;

class casehistory{
    async postaddcasehistory(req, res){
        let{
            patientId,
            doctorId,
            consultationId,
            casehistory,
            datetime
        } =req.body;

        if(
            !patientId|
            !doctorId|
            !consultationId|
            !casehistory|
            !datetime
            
        ){
            return res.status(401).json({ error: "All filled must be required" }); 
        }else{
            try {
                let newcasehistory = new casehistoryModel({
                    patientId,
                    doctorId,
                    consultationId,
                    casehistory,
                    datetime 
                });
                let save = newcasehistory.save();
                if (save) {
                    return res.json({ success: "casehistory create successfully" });
                  }

            } catch (error) {
                console.log(err);
            }
        }

    }

    async getpatientcasehistory(req, res){
        let  patientId  = req.params.id;
        try{
            let casehistory = await casehistoryModel.aggregate([
                {
                  '$lookup': {
                    'from': 'consultations', 
                    'localField': 'conslutationId', 
                    'foreignField': '_id', 
                    'as': 'consultation'
                  }
                }, {
                  '$lookup': {
                    'from': 'doctors', 
                    'localField': 'doctorId', 
                    'foreignField': '_id', 
                    'as': 'doctor'
                  }
                },{
                  '$lookup': {
                    'from': 'patientaddresses', 
                    'localField': 'patientId', 
                    'foreignField': 'patientId', 
                    'as': 'patientaddress'
                  }
                },{
                  '$lookup': {
                    'from': 'doctordetails', 
                    'localField': 'doctorId', 
                    'foreignField': 'doctorId', 
                    'as': 'doctordetails'
                  }
                }, {
                  '$match': {
                    'patientId': new ObjectId(patientId)
                  }
                }, {
                  '$sort': {
                      '_id': -1
                  }
              }
              ])

              if(casehistory){
                  return res.json({casehistory: casehistory});
              }

        }catch(error){
            console.log(error)
        }

    }

    async getdoctorcasehistory(req, res){
      let  doctorId  = req.params.id;
      try{
          let casehistory = await casehistoryModel.aggregate([
            {
              '$lookup': {
                'from': 'patients', 
                'localField': 'patientId', 
                'foreignField': '_id', 
                'as': 'patients'
              }
            }, {
              '$lookup': {
                'from': 'patientdetails', 
                'localField': 'patientId', 
                'foreignField': 'patientId', 
                'as': 'patientdetails'
              }
            }, {
              '$lookup': {
                'from': 'patientaddresses', 
                'localField': 'patientId', 
                'foreignField': 'patientId', 
                'as': 'patientaddress'
              }
            }, {
              '$lookup': {
                'from': 'consultations', 
                'localField': 'conslutationId', 
                'foreignField': '_id', 
                'as': 'consultation'
              }
            }, {
              '$lookup': {
                'from': 'doctors', 
                'localField': 'doctorId', 
                'foreignField': '_id', 
                'as': 'doctor'
              }
            }, {
              '$lookup': {
                'from': 'doctordetails', 
                'localField': 'doctorId', 
                'foreignField': 'doctorId', 
                'as': 'doctordetails'
              }
            }, {
              '$match': {
                'doctorId': new ObjectId(doctorId)
              }
            }, {
              '$sort': {
                  '_id': -1
              }
          }
          ])

            if(casehistory){
                return res.json({casehistory: casehistory});
            }

      }catch(error){
          console.log(error)
      }

  }

}

const casehistoryController = new casehistory();
module.exports = casehistoryController;