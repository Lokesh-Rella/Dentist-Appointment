const mongoose = require("mongoose")

const DentistSchema = new mongoose.Schema({
photo:String,
name:String,
qualification:String,
experience:Number,
clinicName:String,
address:String,
location:String
})

module.exports = mongoose.model("Dentist", DentistSchema)