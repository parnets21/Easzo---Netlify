const express = require("express");
const app = express();
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();
const morgan = require("morgan");
const cookieParser = require("cookie-parser");
const session = require("express-session");
const http = require("http");
const server = http.createServer(app);
const Razorpay = require("razorpay");
const socket = require("socket.io");
const io = socket(server, {
  cors: {
    origin: "*",
  },
});
const multer = require("multer");
const bodyParser = require("body-parser");
const path = require("path");

const razorpay = new Razorpay({
  key_id: "RAZORPAY KEY",
  key_secret: "RAZORPAY SECRET",
});

// Import Doctor Router
const doctorauthRouter = require("./routes/doctorsroutes/auth");
const doctorsRouter = require("./routes/doctorsroutes/doctors");
const prescriptionRouter = require("./routes/doctorsroutes/prescription");
const doctorreviewRouter = require("./routes/doctorsroutes/doctorreview");

// Import Admin Routes

const adminAuthRouter = require("./routes/adminroutes/auth");
const adminStateRouter = require("./routes/adminroutes/state");
const adminCityRouter = require("./routes/adminroutes/city");
const admincouponRouter = require("./routes/adminroutes/coupon");
const adminfaqRouter = require("./routes/adminroutes/faq");
const adminqualificationRouter = require("./routes/adminroutes/qualification");
const adminremediesRouter = require("./routes/adminroutes/remedies");
const adminremediessubcategoryRouter = require("./routes/adminroutes/remediessubcategory");
const adminspecializationRouter = require("./routes/adminroutes/specialization");
const adminsymptomsRouter = require("./routes/adminroutes/symptoms");
const subadminRouter = require("./routes/adminroutes/subadmin");
const pricelistRouter = require("./routes/adminroutes/pricelist");
const packageRouter = require("./routes/adminroutes/packages");
const adminnotificaionRouter = require("./routes/adminroutes/adminnotification");
const adminhealthtipsRouter = require("./routes/adminroutes/healthtips");
// Import Patient Routes

const patientauthRouter = require("./routes/patientroutes/auth");
const patientsRouter = require("./routes/patientroutes/patients");
const consultationRouter = require("./routes/patientroutes/consultation");
const messageRouter = require("./routes/adminroutes/message");
const sliderRouter = require("./routes/adminroutes/slider");
const transactionRouter = require("./routes/patientroutes/transaction");

//Db Connection
const MONGODB_URI = process.env.MONGODB_URI || "mongodb+srv://shitalpatil4801:shitalpatil4801@cluster0.wcw9ml3.mongodb.net/journalStudio?retryWrites=true&w=majority&appName=Cluster0";

mongoose
  .connect(MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of 30s
    socketTimeoutMS: 45000, // Close sockets after 45s of inactivity
    // useCreateIndex: true,
  })
  .then(() =>
    console.log(
      "==============Mongodb Database Connected Successfully=============="
    )
  )
  .catch((err) => {
    console.log("Database Not Connected !!!", err);
    console.error("Error details:", {
      message: err.message,
      code: err.code,
      name: err.name,
      hostname: err.hostname
    });
    
    // Provide helpful troubleshooting information
    if (err.code === 'ENOTFOUND') {
      console.error("\n=== Troubleshooting DNS Error ===");
      console.error("1. Check your internet connection");
      console.error("2. Verify the MongoDB Atlas cluster is active (not paused)");
      console.error("3. Check if your IP is whitelisted in MongoDB Atlas Network Access");
      console.error("4. Try using a VPN or different network if DNS is blocked");
      console.error("5. Verify the connection string is correct");
    }
  });

//middleware
app.use(morgan("dev"));
app.use(cookieParser());
app.use(cors());
// app.use(express.static("public"));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
// app.use(bodyParser.json());
app.use(
  session({ secret: "easzo backend", resave: false, saveUninitialized: false })
);

// Doctor Routes
app.use("/api/doctor", doctorauthRouter);
app.use("/api", doctorsRouter);
app.use("/api", prescriptionRouter);
app.use("/api", doctorreviewRouter);

// Admin Routes

app.use("/api/admin", adminAuthRouter);
app.use("/api/admin", adminStateRouter);
app.use("/api/admin", adminCityRouter);
app.use("/api", admincouponRouter);
app.use("/api", adminfaqRouter);
app.use("/api", adminqualificationRouter);
app.use("/api", adminremediesRouter);
app.use("/api", adminremediessubcategoryRouter);
app.use("/api", adminspecializationRouter);
app.use("/api", adminsymptomsRouter);
app.use("/api", subadminRouter);
app.use("/api/admin", pricelistRouter);
app.use("/api/admin", packageRouter);
app.use("/api", messageRouter);
app.use("/api", adminnotificaionRouter);
app.use("/api", adminhealthtipsRouter);

//Patient Routes
app.use("/api/patient", patientauthRouter);
app.use("/api", patientsRouter);
app.use("/api/consultation", consultationRouter);
app.use("/api/admin", sliderRouter);
app.use("/api/transaction", transactionRouter);

const storage = multer.diskStorage({
  destination(req, file, callback) {
    callback(null, "public/images");
  },
  filename(req, file, callback) {
    callback(null, `${file.fieldname}_${Date.now()}_${file.originalname}`);
  },
});

const upload = multer({ storage });

app.post("/api/upload", upload.array("photo", 3), (req, res) => {
  console.log("file", req.files);
  console.log("body", req.body);
  res.status(200).json({
    message: "success!",
  });
});

const users = {};
var messages = [];
io.on("connection", (socket) => {
  //generate username against a socket connection and store it
  // const userid=username.generateUsername('-')
  if (!users[socket.id]) {
    users[socket.id] = socket.id;
  }
  //send back username
  socket.emit("yourID", socket.id);

  socket.on("patientID", (id) => {
    console.log("patient:", id);
    //   if(!users[id]){
    //     users[id] = socket.id
    // }
    //   socket.on('disconnect', ()=>{
    //     delete users[id]
    // })
  });
  socket.on("doctorID", (id) => {
    console.log("doctorid", id);
    //   if(!users[id]){
    //     users[id] = socket.id
    // }
    //   socket.on('disconnect', ()=>{
    //     delete users[id]
    // })
  });
  // console.log(userid);
  console.log(users);
  io.sockets.emit("allUsers", users);

  socket.on("send-chat-message", (message) => {
    console.log(message);
    messages.push(message);
    io.sockets.emit("chat-message", messages);
  });

  socket.on("callUservideo", (data) => {
    console.log(data);
    io.to(users[data.userToCall]).emit("video", {
      signal: data.signalData,
      from: data.from,
    });
  });

  socket.on("callUseraudio", (data) => {
    console.log(data);
    io.to(users[data.userToCall]).emit("audio", {
      signal: data.signalData,
      from: data.from,
    });
  });

  socket.on("acceptCall", (data) => {
    console.log(data);
    io.to(users[data.to]).emit("callAccepted", data.signal);
  });

  socket.on("messagerequest", (data) => {
    console.log(data);
    io.to(users[data.to]).emit("acceptmessagerequest", { from: data.from });
  });

  socket.on("acceptmessage", (data) => {
    io.to(users[data.to]).emit("acceptedmessagerequest", { from: data.from });
  });

  socket.on("close", (data) => {
    io.to(users[data.to]).emit("close");
  });

  socket.on("rejected", (data) => {
    io.to(users[data.to]).emit("rejected");
  });

  socket.on("disconnect", () => {
    delete users[socket.id];
    messages = [];
  });
});

// Run Server
const PORT = process.env.PORT || 9053;
server.listen(PORT, () => {
  console.log("Server is running on ", PORT);
});
