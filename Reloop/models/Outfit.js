const mongoose = require("mongoose");

const OutfitSchema = new mongoose.Schema({
 title:String,
 category:String,
 size:String,
 price:Number,
 image:String,
 description:String
});

module.exports = mongoose.model("Outfit",OutfitSchema);