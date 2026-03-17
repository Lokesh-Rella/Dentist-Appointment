const router = require("express").Router()
const Appointment = require("../models/Appointment")

router.post("/", async(req,res)=>{
const appointment = new Appointment(req.body)
await appointment.save()
res.json({message:"Appointment booked"})
})

router.get("/", async(req,res)=>{
const appointments = await Appointment.find()
res.json(appointments)
})

module.exports = router