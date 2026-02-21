const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
require("dotenv").config()

const app = express()

app.use(cors())
app.use(express.json())

// Database connect
mongoose.connect(process.env.MONGODB_URL)
.then(()=> console.log("Database Connected"))
.catch(err => console.log(err))


// Schema
const ContactSchema = new mongoose.Schema({
name: String,
email: String,
message: String
})

const Contact = mongoose.model("Contact", ContactSchema)


// API
app.post("/contact", async (req,res)=>{

const data = new Contact(req.body)

await data.save()

res.send("Message Saved")

})


app.listen(process.env.PORT, ()=>{
console.log("Server running")
})