const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

mongoose.connect("mongodb+srv://ashathakkar321:ash130613@cluster1.lkmuqep.mongodb.net/?appName=Cluster1");

const Outfit = require("./models/Outfit");
const Booking = require("./models/Booking");

/* Get outfits */
app.get("/outfits", async (req,res)=>{
 const outfits = await Outfit.find();
 res.json(outfits);
});

/* Add outfit (admin) */
app.post("/outfits", async (req,res)=>{
 const outfit = new Outfit(req.body);
 await outfit.save();
 res.json(outfit);
});

/* Get single outfit */
app.get("/outfits/:id", async (req,res)=>{
 const outfit = await Outfit.findById(req.params.id);
 res.json(outfit);
});

/* Book outfit */
app.post("/booking", async (req,res)=>{
 const booking = new Booking(req.body);
 await booking.save();
 res.json(booking);
});

app.listen(3000, ()=>{
 console.log("Server running on port 3000");
});