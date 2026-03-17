import React from "react"
import DentistList from "./components/DentistList"
import AdminPanel from "./components/AdminPanel"

function App(){
return(
<div className="min-h-screen bg-gray-100">

<h1 className="text-3xl font-bold text-center p-6">
Dentist Appointment Platform
</h1>

<DentistList/>

<div className="mt-12">
<AdminPanel/>
</div>

</div>
)
}

export default App