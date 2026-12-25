const mongoose=require("mongoose")

const LessonSchema=new mongoose.Schema({

userEmail:String,
title:String,
duration:String,
skill:String

})

module.exports=mongoose.model("Lesson",LessonSchema)