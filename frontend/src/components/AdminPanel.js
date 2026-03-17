import React,{useEffect,useState} from "react"

const AdminPanel=()=>{

const [appointments,setAppointments]=useState([])

useEffect(()=>{
fetch("https://dentist-appointment-backend-1-flv6.onrender.com/api/appointments")
.then(res=>res.json())
.then(data=>setAppointments(data))
},[])

return(

<div className="p-6">

<h2 className="text-2xl font-bold mb-4">
Admin Panel
</h2>

<div className="overflow-x-auto">

<table className="min-w-full bg-white shadow rounded">

<thead className="bg-gray-200">

<tr>
<th className="p-2">Patient</th>
<th>Age</th>
<th>Gender</th>
<th>Date</th>
<th>Dentist</th>
<th>Clinic</th>
</tr>

</thead>

<tbody>

{appointments.map(a=>(
<tr key={a._id} className="border-t">

<td className="p-2">{a.patientName}</td>
<td>{a.age}</td>
<td>{a.gender}</td>
<td>{a.appointmentDate}</td>
<td>{a.dentistName}</td>
<td>{a.clinicName}</td>

</tr>
))}

</tbody>

</table>

</div>

</div>

)
}

export default AdminPanel