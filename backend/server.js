require("dotenv").config();
const express = require("express")
const cors = require("cors")
const bodyParser = require("body-parser")
const path = require("path")
const mongoose = require("mongoose")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const multer = require("multer")
const fs = require("fs")
const pdfParse = require("pdf-parse")
const { execFile } = require("child_process")
const { YoutubeTranscript } = require("youtube-transcript")


const User = require("./models/User")
const Lesson = require("./models/Lesson")
const Lecture = require("./models/Lecture")

const app = express()
const PORT = 5000
const SECRET_KEY = process.env.JWT_SECRET;

if (!SECRET_KEY) {
    throw new Error("JWT_SECRET is missing");
}

/* =========================
   Middleware
========================= */

app.use(cors())
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: true }))
app.use(express.json())

/* =========================
   MongoDB
========================= */

mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log("Mongo Error:",err))

/* =========================
   Upload Folder
========================= */

if(!fs.existsSync("uploads")){
fs.mkdirSync("uploads")
}

/* =========================
   Multer
========================= */

const storage = multer.diskStorage({

destination:(req,file,cb)=>{
cb(null,"uploads/")
},

filename:(req,file,cb)=>{
cb(null,Date.now()+"-"+file.originalname)
}

})

const upload = multer({storage})

/* =========================
   Serve Frontend
========================= */

app.use(express.static(path.join(__dirname,"../frontend")))

app.get("/",(req,res)=>{
res.sendFile(path.join(__dirname,"../frontend/index.html"))
})

/* =========================
   Helper: Extract YouTube ID
========================= */

function extractVideoId(url){

try{

const parsed = new URL(url)

if(parsed.hostname.includes("youtu.be")){
return parsed.pathname.replace("/","")
}

if(parsed.hostname.includes("youtube.com")){
return parsed.searchParams.get("v")
}

return null

}catch(err){

return null

}

}

/* =========================
   SIGNUP
========================= */

app.post("/api/signup", async (req,res)=>{

try{

const {name,email,password} = req.body

const cleanEmail = email.toLowerCase().trim()

const existingUser = await User.findOne({email:cleanEmail})

if(existingUser){
return res.json({success:false,message:"User exists"})
}

const hashedPassword = await bcrypt.hash(password,10)

const user = new User({
name,
email:cleanEmail,
password:hashedPassword
})

await user.save()

res.json({success:true})

}catch(err){

console.log(err)
res.json({success:false})

}

})

/* =========================
   LOGIN
========================= */

app.post("/api/login", async (req,res)=>{

try{

const {email,password} = req.body

const cleanEmail = email.toLowerCase().trim()

const user = await User.findOne({email:cleanEmail})

if(!user){
return res.json({success:false,message:"User not found"})
}

const match = await bcrypt.compare(password,user.password)

if(!match){
return res.json({success:false,message:"Invalid password"})
}

const token = jwt.sign(
{userId:user._id},
SECRET_KEY,
{expiresIn:"1h"}
)

res.json({success:true,token})

}catch(err){

console.log(err)
res.json({success:false})

}

})

/* =========================
   RESUME UPLOAD
========================= */

app.post("/api/upload-resume", upload.single("resume"), async (req,res)=>{

try{

if(!req.file){
return res.json({success:false,message:"No file uploaded"})
}

const email = req.body.email

if(!email){
return res.json({success:false,message:"Email missing"})
}

const cleanEmail = email.toLowerCase().trim()

const filePath = path.join(__dirname,"uploads",req.file.filename)

const buffer = fs.readFileSync(filePath)

const pdfData = await pdfParse(buffer)

const resumeText = pdfData.text

/* AI Skill Extraction */

const pythonPath = "D:/MicroSkill/.venv/Scripts/python.exe"
const scriptPath = path.join(__dirname,"../ai/skill_extractor.py")

execFile(

pythonPath,
[scriptPath,resumeText.substring(0,5000)],

async(error,stdout)=>{

if(error){
console.log("Python Error:",error)
return res.json({success:false})
}

let skills=[]

try{
skills = JSON.parse(stdout.trim())
}catch(e){
skills=[]
}

const allSkills=[

"python",
"machine learning",
"deep learning",
"data science",
"sql",
"javascript",
"html",
"css",
"react",
"node",
"tensorflow"

]

const missingSkills = allSkills.filter(s=>!skills.includes(s))

const user = await User.findOneAndUpdate(

{email:cleanEmail},

{
skills,
missingSkills,
resume:req.file.filename
},

{new:true}

)

res.json({
success:true,
skills,
missingSkills,
user
})

}

)

}catch(err){

console.log(err)
res.json({success:false})

}

})

/* =========================
   UPLOAD LECTURE
========================= */

app.post("/api/upload-lecture", upload.single("video"), async (req,res)=>{

try{

const {email,youtube} = req.body

if(!email){
return res.json({success:false,message:"Email missing"})
}

if(!youtube){
return res.json({success:false,message:"YouTube link missing"})
}

const videoId = extractVideoId(youtube)

if(!videoId){
return res.json({success:false,message:"Invalid YouTube link"})
}

/* Get transcript */

let transcript

try{
transcript = await YoutubeTranscript.fetchTranscript(videoId)
}catch(err){

return res.json({
success:false,
message:"Transcript not available for this video"
})

}

const text = transcript.map(t=>t.text).join(" ")

/* Split lecture */

const modules=[

{
title:"Introduction",
summary:text.substring(0,300),
duration:"5 min"
},

{
title:"Core Concepts",
summary:text.substring(300,700),
duration:"6 min"
},

{
title:"Examples",
summary:text.substring(700,1100),
duration:"6 min"
},

{
title:"Conclusion",
summary:text.substring(1100,1500),
duration:"5 min"
}

]

const lecture = new Lecture({
email,
youtube,
modules
})

await lecture.save()

res.json({
success:true,
modules
})

}catch(err){

console.log("Lecture Error:",err)

res.json({
success:false,
message:"Lecture processing failed"
})

}

})

/* =========================
   GET LECTURE
========================= */

app.get("/api/get-lecture/:email", async (req,res)=>{

try{

const lecture = await Lecture.findOne({
email:req.params.email
}).sort({createdAt:-1})

if(!lecture){
return res.json({success:false,message:"No lecture found"})
}

res.json({
success:true,
modules:lecture.modules,
youtube:lecture.youtube
})

}catch(err){

console.log(err)
res.json({success:false})

}

})

/* =========================
   LESSON LIST
========================= */

app.get("/api/lessons/:email", async (req,res)=>{

try{

const lessons = await Lesson.find({
userEmail:req.params.email
})

res.json({
success:true,
lessons
})

}catch(err){

console.log(err)
res.json({success:false})

}

})

/* =========================
   LEARNING PATH
========================= */

app.get("/api/learning-path/:email", async (req,res)=>{

try{

const user = await User.findOne({
email:req.params.email
})

if(!user){
return res.json({success:false})
}

const missingSkills = user.missingSkills || []

const lessonMap={

"machine learning":[
"ML Basics",
"Supervised Learning",
"Model Evaluation"
],

"deep learning":[
"Neural Networks",
"CNN Basics"
],

"data science":[
"Python Data Analysis",
"Pandas"
]

}

let lessons=[]

missingSkills.forEach(skill=>{

if(lessonMap[skill]){
lessons.push(...lessonMap[skill])
}

})

res.json({
success:true,
learningPath:lessons
})

}catch(err){

console.log(err)
res.json({success:false})

}

})

/* =========================
   PROFILE
========================= */

app.get("/api/profile/:email", async (req,res)=>{

try{

const user = await User.findOne({
email:req.params.email
})

res.json({
success:true,
user
})

}catch(err){

console.log(err)
res.json({success:false})

}

})

/* =========================
   START SERVER
========================= */

app.listen(PORT,()=>{

console.log(`Server running on http://localhost:${PORT}`)

})