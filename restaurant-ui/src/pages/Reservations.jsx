import React, { useEffect, useState } from "react";
import api from "../services/api";

function Reservations() {
  const [reservations, setReservations] = useState([]);
  const [tableId, setTableId] = useState("");
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [tables, setTables] = useState([]);

  const fetchData = async () => {
    const [resRes, tablesRes] = await Promise.all([api.get("/Reservation"), api.get("/Table")]);
    setReservations(resRes.data);
    setTables(tablesRes.data);
  };

  useEffect(()=>{ fetchData(); }, []);

  const createReservation = async () => {
    if(!tableId || !name || !date) return;
    await api.post("/Reservation", { tableId: parseInt(tableId), name, date });
    setTableId(""); setName(""); setDate("");
    fetchData();
  };

  const deleteReservation = async (id) => { await api.delete(`/Reservation/${id}`); fetchData(); };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Reservations</h2>
      <div style={{ marginBottom:"10px" }}>
        <select value={tableId} onChange={e=>setTableId(e.target.value)} style={{ marginRight:"5px" }}>
          <option value="">Select Table</option>
          {tables.map(t=><option key={t.id} value={t.id}>Table #{t.number}</option>)}
        </select>
        <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} style={{ marginRight:"5px" }} />
        <input type="datetime-local" value={date} onChange={e=>setDate(e.target.value)} style={{ marginRight:"5px" }} />
        <button onClick={createReservation}>Add</button>
      </div>

      <table border="1" cellPadding="5" style={{ width:"100%", borderCollapse:"collapse" }}>
        <thead>
          <tr>
            <th>ID</th><th>Table</th><th>Name</th><th>Date</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {reservations.map(r=>(
            <tr key={r.id}>
              <td>{r.id}</td><td>{r.tableId}</td><td>{r.name}</td><td>{r.date}</td>
              <td><button onClick={()=>deleteReservation(r.id)}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Reservations;
