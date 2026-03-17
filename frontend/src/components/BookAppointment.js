import React,{useState} from "react"

const BookAppointment=({dentist,setSelectedDentist})=>{

const [form,setForm]=useState({
patientName:"",
age:"",
gender:"",
appointmentDate:""
})

const handleSubmit=async(e)=>{
e.preventDefault()

await fetch("https://dentist-appointment-backend-1-flv6.onrender.com/api/appointments",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({
...form,
dentistName:dentist.name,
clinicName:dentist.clinicName
})
})

alert("Appointment Booked Successfully")

setForm({
patientName:"",
age:"",
gender:"",
appointmentDate:""
})

setSelectedDentist(null)
}

return(

<div 
className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center"
onClick={()=>setSelectedDentist(null)}
>

<form
onSubmit={handleSubmit}
onClick={(e)=>e.stopPropagation()}
className="bg-white p-6 rounded-lg w-96 relative">

<button
type="button"
onClick={()=>setSelectedDentist(null)}
className="absolute top-2 right-3 text-xl font-bold text-gray-600">
✕
</button>

<h2 className="text-xl font-bold mb-4">
Book Appointment
</h2>

<input
value={form.patientName}
placeholder="Patient Name"
className="border p-2 w-full mb-2"
onChange={e=>setForm({...form,patientName:e.target.value})}
/>

<input
value={form.age}
placeholder="Age"
className="border p-2 w-full mb-2"
onChange={e=>setForm({...form,age:e.target.value})}
/>

<select
value={form.gender}
className="border p-2 w-full mb-2"
onChange={e=>setForm({...form,gender:e.target.value})}
>
<option value="">Select Gender</option>
<option>Male</option>
<option>Female</option>
</select>

<input
value={form.appointmentDate}
type="date"
className="border p-2 w-full mb-2"
onChange={e=>setForm({...form,appointmentDate:e.target.value})}
/>

<button
className="bg-green-600 text-white px-4 py-2 w-full rounded">
Confirm Appointment
</button>

</form>

</div>

)
}

export default BookAppointment