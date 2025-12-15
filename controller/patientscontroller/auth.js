const { toTitleCase, validateEmail } = require("../../config/function");
const nodemailer = require("nodemailer");
const bcrypt = require("bcryptjs");
const patientModel = require("../../models/patientmodels/patients");
// const patientdetailModel = require("../../models/patientmodels/patientdetails");
const jwt = require("jsonwebtoken");
const { JWT_SECRET } = require("../../config/key");
const axios = require("axios");

class Auth {
  async allUser(req, res) {
    try {
      let allUser = await patientModel.find({});
      res.json({ users: allUser });
    } catch {
      res.status(404);
    }
  }

  /* User Registration/Signup controller  */
  async postSignup(req, res) {
    let { name, email, password, cPassword, phoneNumber, gender, dateofbirth } =
      req.body;
    let error = {};
    let file = req.file.filename;
    if (!name || !email || !password || !cPassword || !phoneNumber) {
      //   error = {
      //     ...error,
      //     name: "Filed must not be empty",
      //     email: "Filed must not be empty",
      //     password: "Filed must not be empty",
      //     cPassword: "Filed must not be empty",
      //     phoneNumber: "Filed must not be empty",
      //   };
      return res.status(500).json({ error: "Filed must not be empty" });
    }
    if (name.length < 3 || name.length > 25) {
      error = { error: "Name must be 3-25 charecter" };
      return res.status(500).json({ error });
    } else {
      if (validateEmail(email)) {
        name = toTitleCase(name);
        if ((password.length > 255) | (password.length < 8)) {
          //   error = {
          //     ...error,
          //     password: "Password must be 8 charecter",
          //     name: "",
          //     email: "",
          //   };
          return res
            .status(500)
            .json({ error: "Password must be 8 charecter" });
        } else {
          // If Email & Number exists in Database then:
          try {
            password = bcrypt.hashSync(password, 10);
            const data = await patientModel.findOne({ email: email });
            const phone = await patientModel.findOne({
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
              let newUser = new patientModel({
                name,
                email,
                password,
                phoneNumber,
                gender,
                dateofbirth,
                profileimage: file,
                // ========= Here role 1 for admin signup role 0 for customer signup =========
                role: 1,
              });

              const key = "84f36c7a6cdc0b8dc70917650e20bba9efdf2bbe835fca29";
              const sid = "easzo1";
              const token = "21aa1ecb32951eb2081b3bcec67bf056810c2f1716fa12fc";
              const from = "08047092343";
              const to = phoneNumber;
              const body = `Dear  ${name},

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
                  let save = await newUser.save();
                  if (save) {
                    return res.json({
                      success: "Account create successfully. Please login",
                      user: {
                        id: data._id,
                        name: data.name,
                        email: data.email,
                        phoneNumber: data.phoneNumber,
                        verified: data.verified,
                        status: data.status,
                        img: data.profileimage,
                      },
                    });
                  }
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
        // error = {
        //   ...error,
        //   password: "",
        //   name: "",
        //   email: "Email is not valid",
        // };
        return res.status(500).json({ error: "Email is not valid" });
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
      const data = await patientModel.findOneAndUpdate(
        { email: email },
        { status: "online" }
      );
      if (!data) {
        return res.status(500).json({
          error: "Invalid Email",
        });
      } else {
        const login = await bcrypt.compare(password, data.password);
        if (login) {
          const token = jwt.sign(
            {
              id: data._id,
              role: data.userRole,
              name: data.name,
              email: data.email,
              phonenumber: data.phoneNumber,
              verified: data.verified,
              profilestatus: data.profilestatus,
              img: data.profileimage,
            },
            JWT_SECRET
          );
          const encode = jwt.verify(token, JWT_SECRET);
          // if(data.profilestatus === false){
          return res.json({
            token: token,
            user: encode,
          });
          // }else{
          //     const pantientprofile = await patientdetailModel.findOne({ patientId: data._id });
          //     return res.json({
          //       token: token,
          //       user: encode,
          //       profiledetails: pantientprofile,
          //     });
          //   }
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
      const data = await patientModel.findOneAndUpdate(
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
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "parnetstech7@gmail.com",
        pass: "@Tech2019*",
      },
    });

    const mailOptions = {
      from: "parnetstech7@gmail.com",
      to: email,
      subject: "Reset Password",
      text: `Password : ${newPassword}`,
    };
    let data = await patientModel.findOne({ email: email });
    if (data) {
      newPassword = bcrypt.hashSync(newPassword, 10);
      let passChange = patientModel.findOneAndUpdate(
        { email: email },
        {
          password: newPassword,
        }
      );
      passChange.exec((err, result) => {
        transporter.sendMail(mailOptions, function (error, info) {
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
      const data = await patientModel.findOne({ _id: user });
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
      const data = await patientModel.findOne({ _id: uId });
      if (!data) {
        return res.json({
          error: "Invalid user",
        });
      } else {
        const oldPassCheck = await bcrypt.compare(oldPassword, data.password);
        if (oldPassCheck) {
          newPassword = bcrypt.hashSync(newPassword, 10);
          let passChange = patientModel.findByIdAndUpdate(uId, {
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
