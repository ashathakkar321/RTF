const mongoose = require("mongoose");

const BookingSchema = new mongoose.Schema({
 name:String,
 outfitId:String,
 startDate:String,
 endDate:String
});

module.exports = mongoose.model("Booking",BookingSchema);