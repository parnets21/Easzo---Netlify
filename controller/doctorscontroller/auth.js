const { toTitleCase, validateEmail } = require("../../config/function");
const nodemailer = require("nodemailer");
const bcrypt = require("bcryptjs");
const doctorModel = require("../../models/doctormodels/doctors");
const jwt = require("jsonwebtoken");
const { JWT_SECRET } = require("../../config/key");
const smtpTransport = require('nodemailer-smtp-transport');

class Auth {
  async alldoctor(req, res) {
    try {
      let allUser = await doctorModel.find({});
      res.json({ doctors: allUser });
    } catch {
      res.status(404);
    }
  }

  /* Doctor Registration/Signup controller  */
  async postSignup(req, res) {
    let {
      name,
      email,
      password,
      category,
      cPassword,
      phoneNumber,
      profession,
      licenseno,
      regno,
      prooftype,
      specialisation,
      consultationmode,
      consultationtype,
      address,
      state,
      city,
      workplace,
      qualification,
      gender,
      experience,
      clinicdetails,
      alternativeNumber,
      language,
      vaccination,
      radius,
      nursespecialisation,
      status
    } = req.body;
    let file = req.files[0].filename;
    let file1 = req.files[1].filename;
    let file2;
    let file3 = [];
    if (
      profession === "Doctor" ||
      profession === "Nurse" ||
      profession === "Veterinary"
    ) {
      file2 = req.files[2].filename;
    }

    if (profession === "PetDayCare" || profession === "PetBoarding") {
      file3 = [
        req.files[2].filename,
        req.files[3].filename,
        req.files[4].filename,
        req.files[5].filename,
        req.files[6].filename,
      ];
    }
    
    console.log( password, cPassword, name, email)

    if (!name || !email || !password || !cPassword || !phoneNumber) {
      return res.status(500).json({ error: "Filed must not be empty" });
    }
    else if (name.length < 3 || name.length > 25) {
      return res.status(500).json({ error: "Name must be 3-25 character" });
    } else {
      if (validateEmail(email)) {
        name = toTitleCase(name);
        if ((password.length > 255) || (password.length < 8)) {
            console.log(password)
          return res
            .status(500)
            .json({ error: "Password must be 8 character" });
        } else {
          // If Email & Number exists in Database then:
          try {
            password = bcrypt.hashSync(password, 10);
            const data = await doctorModel.findOne({ email: email });
            const phone = await doctorModel.findOne({
              phoneNumber: phoneNumber,
            });
            if (phone) {
              return res
                .status(500)
                .json({ error: "Phone Number already exists" });
            }
            if (data) {
              return res.status(500).json({ error: "Email already exists" });
            } else {
              let newUser = new doctorModel({
                name,
                email,
                password,
                phoneNumber,
                category,
                profession,
                licenseno,
                regno,
                prooftype,
                profileimage: file,
                proof: file1,
                specialisation,
                address,
                consultationmode,
                consultationtype,
                certificate: file2,
                state,
                city,
                workplace,
                gender,
                qualification,
                experience,
                clinicdetails,
                alternativeNumber,
                vaccination,
                language,
                radius,
                nursespecialisation,
                daycareimage: file3,
                userRole: 1,
                // $push : {oldpassword : password},
                status
              });
              newUser
                .save()
                .then((data) => {
                  return res.json({
                    success: "Account create successfully. Please login",
                    user: {
                      id: data._id,
                      name: data.name,
                      email: data.email,
                      category: data.category,
                      profession: data.profession,
                      phoneNumber: data.phoneNumber,
                      verified: data.verified,
                      status: data.status,
                    },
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
        return res.status(500).json({ error: "Email is not valid" });
      }
    }
  }

  /* Doctor Login/Signin controller  */
  async postSignin(req, res) {
    let { email, password } = req.body;
    if (!email || !password) {
      return res.status(500).json({
        error: "Fields must not be empty",
      });
    }

    try {
      const data = await doctorModel.findOneAndUpdate(
        { email: email, approvestatus: "approved" },
        { status: "online" }
      );

      if (!data) {
        return res.status(500).json({
          error: "Invalid Email",
        });
      } else {
        // console.log(await bcrypt.getSalt(data.password));
        const login = await bcrypt.compare(password, data.password);
        if (login) {
          const token = jwt.sign(
            {
              id: data._id,
              role: data.userRole,
              name: data.name,
              email: data.email,
              category: data.category,
              profession: data.profession,
              phonenumber: data.phoneNumber,
              profileimage: data.profileimage,
              blockstatus: data.blockstatus,
              approvestatus: data.approvestatus,
               status: data.status,
            },
            JWT_SECRET
          );
          const encode = jwt.verify(token, JWT_SECRET);

          return res.json({
            token: token,
            user: encode,
          });
        } else {
          return res.status(500).json({
            error: "Invalid Password",
          });
        }
      }
    } catch (err) {
      console.log(err);
    }
  }

  async getsignout(req, res) {
    let user = req.params.id;
    try {
      const data = await doctorModel.findOneAndUpdate(
        { _id: user },
        { status: "offline" }
      );
      if (!data) {
        return res.status(403).json({
          error: "Cannot able to find the user",
        });
      } else {
        return res.json({ success: "Sign Out Successful" });
      }
    } catch (err) {
      console.log(err);
    }
  }

  async postmail(req, res) {
    let { email } = req.body;

    function randomString(length, chars) {
      var mask = "";
      if (chars.indexOf("a") > -1) mask += "abcdefghijklmnopqrstuvwxyz";
      if (chars.indexOf("A") > -1) mask += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
      if (chars.indexOf("#") > -1) mask += "0123456789";
      if (chars.indexOf("!") > -1) mask += "~`!@#$%^&*()_+-={}[]:\";'<>?,./|\\";
      var result = "";
      for (var i = length; i > 0; --i)
        result += mask[Math.floor(Math.random() * mask.length)];
      return result;
    }

    let newPassword = randomString(10, "aA#");
    const doctor = nodemailer.createTransport(smtpTransport({
      host: "vps.parnetsgroup.com",
        secureConnection: false,
        tls: {
          rejectUnauthorized: false
        },
        port: 587,
      auth: {
        user: "no-reply@easzo.com",
        pass: "Easzo@123",
      },    
    //   secure: true
    }));

    const mailOptions = {
      from: "no-reply@easzo.com",
      to: email,
      subject: "Reset Password",
      text: `Password : ${newPassword}`,
    };
    console.log(newPassword);
    let data = await doctorModel.findOne({ email: email });
    if (data) {
      newPassword = bcrypt.hashSync(newPassword, 10);
      let passChange = doctorModel.findOneAndUpdate(
        { email: email },
        {
          password: newPassword,
        }
      );
      passChange.exec((err, result) => {
        doctor.sendMail(mailOptions, function (error, info) {
          if (error) {
            console.log(error);
          } else {
            console.log("Email sent: " + info.response);
            return res.json({ success: "mail send" });
          }
        });
      });
    } else {
      return res.status(403).json({ error: "Email not Register" });
    }
  }

  async statuscheck(req, res) {
    let user = req.params.id;
    try {
      const data = await doctorModel.findOne({ _id: user });
      if (!data) {
        return res.status(403).json({
          error: "Cannot able to find the user",
        });
      } else if (data.status === "online") {
        return res.json({ success: "user online" });
      } else {
        return res.status(403).json({ success: "user offline" });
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
      const data = await doctorModel.findOne({ _id: uId });
      if (!data) {
        return res.json({
          error: "Invalid user",
        });
      } else {
        const oldPassCheck = await bcrypt.compare(oldPassword, data.password);
        if (oldPassCheck) {
          if ((newPassword.length > 255) | (newPassword.length < 8)) {
            return res
              .status(500)
              .json({ error: "Password must be 8 charecter" });
          } else{
            newPassword = bcrypt.hashSync(newPassword, 10);
            let pwcheck = doctorModel.find({ oldpassword: { $elemMatch : newPassword}});
            console.log(newPassword);
            // console.log(pwcheck);
              if(pwcheck){
                  return res.status(500).json({success: "Entered Last Password"});
                  console.log("Entered Last Password");
              }
              else{
                    let passChange = doctorModel.findByIdAndUpdate({ _id: uId }, {
                    password: newPassword,
                    $push: { oldpassword: newPassword }
                 });
               console.log(passChange);
                passChange.exec((err, result) => {
                if (err) console.log(err);
                return res.json({ success: "Password updated successfully" });
               });
            }
          }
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
