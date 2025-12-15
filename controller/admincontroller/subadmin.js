const adminModel = require("../../models/adminmodels/admins"); 
const bcrypt = require("bcryptjs");
const { toTitleCase, validateEmail } = require("../../config/function");

class subadmin{

    async postaddsubadmin(req, res) {
        let { name, email, password, phoneNumber, subadmin, humancare, petcare, adddoctor, packages, walletmanagment, discountmanagment, ledger, state, city, specialization, symptoms, pricelist,
            approvalrequest, feedbackmanagment, bannermanagment, addnotification, patient, contactsupport, appointments
        } = req.body;
        let error = {};
        if (!name || !email || !password || !phoneNumber) {
          error = {
            ...error,
            name: "Filed must not be empty",
            email: "Filed must not be empty",
            password: "Filed must not be empty",            
            phoneNumber: "Filed must not be empty",
          };
          return res.json({ error });
        }
        if (name.length < 3 || name.length > 25) {
          error = { ...error, name: "Name must be 3-25 charecter" };
          return res.json({ error });
        } else {
          if (validateEmail(email)) {
            name = toTitleCase(name);
            if ((password.length > 255) | (password.length < 8)) {
              error = {
                ...error,
                password: "Password must be 8 charecter",
                name: "",
                email: "",
              };
              return res.status(403).json({ error });
            } else {
              // If Email & Number exists in Database then:
              try {
                password = bcrypt.hashSync(password, 10);
                const data = await adminModel.findOne({ email: email });
                if (data) {
                  error = {
                    ...error,
                    password: "",
                    name: "",   
                    email: "Email already exists",
                  };
                  return res.status(403).json({ error });
                } else {
                  let newUser = new adminModel({
                    name,
                    email,
                    password,
                    phoneNumber,
                    // ========= Here role 1 for admin signup role 0 for customer signup =========
                    userRole: 4,
                    subadmin,
                    humancare,
                    petcare,
                    adddoctor,
                    packages,
                    walletmanagment,
                    discountmanagment,
                    ledger,
                    state,
                    city,
                    specialization,
                    symptoms,
                    pricelist,
                    approvalrequest,
                    feedbackmanagment,
                    bannermanagment,
                    addnotification,
                    patient,
                    contactsupport,
                    appointments
                  });
                  newUser
                    .save()
                    .then((data) => {
                      return res.json({
                        success: "Account create successfully. Please login", 
                        // user:{
                        //   id : data._id,
                        //   name: data.name,
                        //   email: data.email,
                        //   phoneNumber: data.phoneNumber,                      
                        //   status: data.status
                        // }
                      });
                    })
                    .catch((err) => {
                      console.log(err);
                    });
                }
              } catch (err) {
                console.log(err);
              }
            }
          } else {
            error = {
              ...error,
              password: "",
              name: "",
              email: "Email is not valid",
            };
            return res.status(403).json({ error });
          }
        }
      }

      async getallsubadmin(req, res){
        let subadmin = await adminModel.find({userRole:4});
        if(subadmin){
          return res.json({subadmin:subadmin});
        }else{
          return res.status(403).json({error: "No subadmin exist"});
        }
      }

    async getsubadmin(req, res){
        let id = req.params.id
        let subadmin = await adminModel.findOne({_id: id});
        if(subadmin){
          return res.json({subadmin:subadmin});
        }else{
          return res.status(403).json({error: "No subadmin exist"});
        }
      }

    async deletesubadmin(req, res){
        let id = req.params.id
        let subadmin = await adminModel.deleteOne({_id : id});
        if(subadmin){
         res.json({ sucess: "Subadmin  deleted " });
        }else{
          return res.status(403).json({error: "No subadmin exist"});
        }
      }

}

const subadminController = new subadmin();
module.exports = subadminController;