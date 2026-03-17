# Dentist Appointment Booking Platform

A simple full-stack web app to **view dentists and book appointments** using the MERN stack.

---
## 🚀 Features

* View dentist list
* Book appointment
* Admin panel to see all bookings
* Responsive design (mobile + desktop)
---
## 🧰 Tech Stack

* Frontend: React + Tailwind CSS
* Backend: Node.js + Express
* Database: MongoDB
---

## ⚙️ Setup

### Backend

```
cd backend
npm install
npm start
```

### Frontend

```
cd frontend
npm install
npm start
```

---

## 🔗 API

* GET `/api/dentists` → Get dentists
* POST `/api/dentists` → Add dentist
* GET `/api/appointments` → Get appointments
* POST `/api/appointments` → Book appointment

---
# Project Structure

dentist-appointment/
├── backend/
│   ├── server.js
│   ├── models/
│   │   ├── Dentist.js
│   │   └── Appointment.js
│   └── routes/
│       ├── dentistRoutes.js
│       └── appointmentRoutes.js
├── src/
│   ├── components/
│   │   ├── DentistList.js
│   │   ├── BookAppointment.js
│   │   └── AdminPanel.js
│   ├── App.js
│   └── index.js
└── README.md
```

```

---

## 👨‍💻 Author
Lokesh Rella
