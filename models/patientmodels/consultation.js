const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema.Types;
const autoIncrement = require("mongoose-auto-increment");

const consultationSchema = new mongoose.Schema(
  {
    patientId: {
      type: ObjectId,
      ref: "patients",
      required: true,
    },
    doctorId: {
      type: ObjectId,
      ref: "doctors",
      required: true,
    },
    consultationId:{
      type: String,
    },
    familymemberId: {
      type: ObjectId,
      ref: "patientfamily",
    },
    transactionId: {
      type: String,
    },
     packagename: {
      type: String,
    },
     packageprice: {
      type: String,
    },
     packagelist: {
      type: Array,
    },
    pettype:{
      type: String,  
    },
    name: {
      type: String,
    },
    age: {
      type: String,
    },
    timeslot: {
      type: String,
    },
    address: {
      type: String,
    },
    date: {
      type: String,
    },
    consultationtype: {
      type: String,
    },
    priorityofconsultation: {
      type: String,
    },
    phonenumber: {
      type: String,
    },
    patienttype: {
      type: String,
    },
    reason: {
      type: String,
    },
    bookingdatetime: {
      type: String,
    },
    doctornumber: {
      type: String,
    },
    paymentmethod: {
      type: String,
    },
    doctorname: {
      type: String,
    },
    day: {
      type: String,
    },
    daymode: {
      type: String,
    },
    fee: {
      type: Number,
    },
    location:{
        type: String,
    },
    lat:{
      type: Number  
    },
    long:{
        type: Number
    },
    status: {
      type: String,
      default: "pending",
      enum: ["pending", "accepted", "compeleted", "cancelled"],
    },
    homestatus: {
      type: String,
      default: "confirmed",
      enum: ["confirmed", "ontheway", "reached", "completed"],
    },
  },
  { timestamps: true }
);

autoIncrement.initialize(mongoose.connection);
consultationSchema.plugin(autoIncrement.plugin, {
  model: "post", // collection or table name in which you want to apply auto increment
  field: "consultationId", // field of model which you want to auto increment
  prefix: "P",
  startAt: 1000000, // start your auto increment value from 1
  incrementBy: 1, // incremented by 1
});

const consultationModel = mongoose.model("consultation", consultationSchema);
module.exports = consultationModel;
