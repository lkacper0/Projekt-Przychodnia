import { useState } from "react";

function App() {

const [patients, setPatients] = useState([]);
const [newPatient, setNewPatient] = useState("");

const [doctors, setDoctors] = useState([]);
const [newDoctor, setNewDoctor] = useState("");

const [appointments, setAppointments] = useState([]);
const [appointmentPatient, setAppointmentPatient] = useState("");
const [appointmentDoctor, setAppointmentDoctor] = useState("");
const [appointmentDate, setAppointmentDate] = useState("");

return (
<div style={{ padding: 20, fontFamily: "Arial" }}>

  <h2>Pacjenci</h2>
  <input
    type="text"
    value={newPatient}
    onChange={(e) => setNewPatient(e.target.value)}
    placeholder="Imię pacjenta"
  />
  <button onClick={() => {
    if (newPatient !== "") {
      setPatients([...patients, newPatient]);
      setNewPatient("");
    }
  }}>
    Dodaj pacjenta
  </button>

  <ul>
    {patients.map((p, i) => <li key={i}>{p}</li>)}
  </ul>

  <h2>Lekarze</h2>
  <input
    type="text"
    value={newDoctor}
    onChange={(e) => setNewDoctor(e.target.value)}
    placeholder="Imię lekarza"
  />
  <button onClick={() => {
    if (newDoctor !== "") {
      setDoctors([...doctors, newDoctor]);
      setNewDoctor("");
    }
  }}>
    Dodaj lekarza
  </button>

  <ul>
    {doctors.map((d, i) => <li key={i}>{d}</li>)}
  </ul>

  <h2>Rezerwacja wizyty</h2>

  <select
    value={appointmentPatient}
    onChange={(e) => setAppointmentPatient(e.target.value)}
  >
    <option value="">Wybierz pacjenta</option>
    {patients.map((p, i) => <option key={i} value={p}>{p}</option>)}
  </select>

  <select
    value={appointmentDoctor}
    onChange={(e) => setAppointmentDoctor(e.target.value)}
  >
    <option value="">Wybierz lekarza</option>
    {doctors.map((d, i) => <option key={i} value={d}>{d}</option>)}
  </select>

  <input
    type="datetime-local"
    value={appointmentDate}
    onChange={(e) => setAppointmentDate(e.target.value)}
  />

  <button onClick={() => {
    if (appointmentPatient !== "" && appointmentDoctor !== "" && appointmentDate !== "") {
      setAppointments([
        ...appointments,
        {
          patient: appointmentPatient,
          doctor: appointmentDoctor,
          date: appointmentDate
        }
      ]);

      setAppointmentPatient("");
      setAppointmentDoctor("");
      setAppointmentDate("");
    }
  }}>
    Zarezerwuj wizytę
  </button>

  <h3>Lista wizyt</h3>
  <ul>
    {appointments.map((a, i) =>
      <li key={i}>
        Pacjent: {a.patient} – Lekarz: {a.doctor} – Data: {a.date}
      </li>
    )}
  </ul>
</div>

);
}

export default App;