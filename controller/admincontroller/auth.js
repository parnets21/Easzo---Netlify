const { toTitleCase, validateEmail } = require("../../config/function");
const nodemailer = require('nodemailer');
const bcrypt = require("bcryptjs");
const adminModel = require("../../models/adminmodels/admins"); 
const jwt = require("jsonwebtoken");
const { JWT_SECRET } = require("../../config/key");

class Auth {  

  async allUser(req, res) {
    try {
      let allUser = await adminModel.find({});
      res.json({ users: allUser });
    } catch {
      res.status(404);
    }
  }

  /* User Registration/Signup controller  */
  async postSignup(req, res) {
    let { name, email, password, cPassword, phoneNumber } = req.body;
    let error = {};
    if (!name || !email || !password || !cPassword || !phoneNumber) {
      error = {
        ...error,
        name: "Filed must not be empty",
        email: "Filed must not be empty",
        password: "Filed must not be empty",
        cPassword: "Filed must not be empty",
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
                role: 1,
              });
              newUser
                .save()
                .then((data) => {
                  return res.json({
                    success: "Account create successfully. Please login", user:{
                      id : data._id,
                      name: data.name,
                      email: data.email,
                      phoneNumber: data.phoneNumber,                      
                      status: data.status
                    }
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

  /* User Login/Signin controller  */
  async postSignin(req, res) {
    let { email, password } = req.body;
    if (!email || !password) {
      return res.json({
        error: "Fields must not be empty",
      });
    }
    try {
      const data = await adminModel.findOneAndUpdate({ email: email },{status:"online"});
      if (!data) {
        return res.status(403).json({
          error: "Invalid email or password",
        });
      } else {
        const login = await bcrypt.compare(password, data.password);
        if (login) {
          const token = jwt.sign(
            { id: data._id, role: data.userRole, name: data.name, email: data.email, phonenumber: data.phoneNumber, subadmin: data.subadmin, 
              patient: data.patient, 
              doctor: data.doctor, 
              product: data.product, 
              orders: data.orders, 
              consultation: data.consultation, 
              disease: data.disease, 
              specialization: data.specialization, 
              promocode: data.promocode, 
              healthpackage: data.healthpackage},
            JWT_SECRET
          );
          const encode = jwt.verify(token, JWT_SECRET);
          
          return res.json({
            token: token,
            user: encode,
          });       
        } else {
          return res.status(403).json({
            error: "Invalid email or password",
          });
        }
      }
    } catch (err) {
      console.log(err);
    }
  }

  async getsignout (req,res){
    let user = req.params.id;
    try {
    const data = await  adminModel.findOneAndUpdate({ _id: user },{status:"offline"});
    if(!data){
      return res.status(403).json({
        error: "Cannot able to find the user",
      });
    }
    else{
      return res.json({success:"Sign Out Successful"});
    }
  } catch (err) {
    console.log(err);
  }
  }

  async postmail(req, res){

    let { email } = req.body;

    function randomString(length, chars) {
      var mask = '';
      if (chars.indexOf('a') > -1) mask += 'abcdefghijklmnopqrstuvwxyz';
      if (chars.indexOf('A') > -1) mask += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      if (chars.indexOf('#') > -1) mask += '0123456789';
      if (chars.indexOf('!') > -1) mask += '~`!@#$%^&*()_+-={}[]:";\'<>?,./|\\';
      var result = '';
      for (var i = length; i > 0; --i) result += mask[Math.floor(Math.random() * mask.length)];
      return result;
  }

    let newPassword = randomString(10, 'aA#');
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {        
        user: 'parnetstech7@gmail.com',
        pass: '@Tech2019*',
        
      }
    });
    
    const mailOptions = {
      from: 'parnetstech7@gmail.com',
      to: email ,
      subject: 'Reset Password',
      text:`Password : ${newPassword}` 
    };
    let data = await adminModel.findOne({email: email});
    if (data) {
      newPassword = bcrypt.hashSync(newPassword, 10);
      let passChange = adminModel.findOneAndUpdate({email : email} , {
        password: newPassword,
      });
    passChange.exec((err, result) => {
    transporter.sendMail(mailOptions, function(error, info){
      if (error) {
        console.log(error);
      } else {
        console.log('Email sent: ' + info.response);
        return res.json({success: "mail send"})
      }
    });
  });   
  }else{
    return res.status(403).json({error: "Email not Register"})
  }

}

  async statuscheck (req,res){
    let user = req.params.id;
    try {
    const data = await  adminModel.findOne({ _id: user });
    if(!data){
      return res.status(403).json({
        error: "Cannot able to find the user",
      });
    }
    else if(data.status==="online"){
      return res.json({success:"user online"});
    }else{
      return res.status(403).json({success:"user offline"});
    }
  } catch (err) {
    console.log(err);
  }
  }

  async changePassword(req, res) {
    let { uId, oldPassword, newPassword } = req.body;
    if (!uId || !oldPassword || !newPassword) {
      return res.json({ message: "All filled must be required" });
    } else {
      const data = await adminModel.findOne({ _id: uId });
      if (!data) {
        return res.json({
          error: "Invalid user",
        });
      } else {
        const oldPassCheck = await bcrypt.compare(oldPassword, data.password);
        if (oldPassCheck) {
          newPassword = bcrypt.hashSync(newPassword, 10);
          let passChange = adminModel.findByIdAndUpdate(uId, {
            password: newPassword,
          });

          passChange.exec((err, result) => {
            if (err) console.log(err);          
            return res.json({ success: "Password updated successfully" });
          });
        } else {
          return res.status(403).json({
            error: "Your old password is wrong!!",
          });
        }
      }
    }
  }
}

const authController = new Auth();
module.exports = authController;
