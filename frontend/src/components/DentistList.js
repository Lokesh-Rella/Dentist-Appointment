import React,{useEffect,useState} from "react"
import BookAppointment from "./BookAppointment"

const DentistList=()=>{

const [dentists,setDentists]=useState([])
const [selectedDentist,setSelectedDentist]=useState(null)

useEffect(()=>{
fetch("https://dentist-appointment-backend-1-flv6.onrender.com/api/dentists")
.then(res=>res.json())
.then(data=>setDentists(data))
},[])

return(

<div className="p-6">

<h2 className="text-2xl font-semibold mb-6">
Available Dentists
</h2>

<div className="grid md:grid-cols-3 gap-6">

{dentists.map(dentist=>(

<div
key={dentist._id}
className="bg-white shadow rounded-lg p-4">

<img
src={dentist.photo} alt={dentist.name}
className="w-full h-40 object-cover rounded"
/>

<h3 className="text-xl font-semibold mt-2">
{dentist.name}
</h3>

<p>{dentist.qualification}</p>
<p>{dentist.experience} years experience</p>
<p>{dentist.clinicName}</p>
<p className="text-gray-500">{dentist.location}</p>

<button
className="mt-3 bg-blue-600 text-white px-4 py-2 rounded w-full"
onClick={()=>setSelectedDentist(dentist)}
>
Book Appointment
</button>

</div>

))}

</div>

{selectedDentist && (
<BookAppointment
dentist={selectedDentist}
setSelectedDentist={setSelectedDentist}
/>
)}

</div>

)
}

export default DentistList