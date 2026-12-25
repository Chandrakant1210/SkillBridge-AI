const mongoose = require("mongoose")

const LectureSchema = new mongoose.Schema({

email:String,

youtube:String,

modules:[

{
title:String,
summary:String,
duration:String
}

],

createdAt:{
type:Date,
default:Date.now
}

})

module.exports = mongoose.model("Lecture",LectureSchema)