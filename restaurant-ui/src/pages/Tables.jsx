import React, { useEffect, useState } from "react";
import api from "../services/api";

function Tables() {
  const [tables, setTables] = useState([]);
  const [number, setNumber] = useState("");
  const [capacity, setCapacity] = useState("");
  const [type, setType] = useState("0"); // default "Table"
  const [editId, setEditId] = useState(null);
  const [editNumber, setEditNumber] = useState("");
  const [editCapacity, setEditCapacity] = useState("");
  const [editType, setEditType] = useState("0");
  const [error, setError] = useState("");

  const typeMap = { 0: "Table", 1: "Cabin" };
  const tableTypes = ["Table", "Cabin"];

  const fetchTables = async () => {
    try {
      const res = await api.get("/Table");
      setTables(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch tables");
    }
  };

  useEffect(() => {
    fetchTables();
  }, []);

  const createTable = async () => {
    if (!number || !capacity) return alert("Fill all fields");
    try {
      await api.post("/Table", { 
        number: parseInt(number), 
        capacity: parseInt(capacity), 
        type: parseInt(type) 
      });
      setNumber(""); setCapacity(""); setType("0");
      fetchTables();
    } catch (err) {
      console.error(err);
      setError("Failed to create table");
    }
  };

  const deleteTable = async (id) => {
    try {
      await api.delete(`/Table/${id}`);
      fetchTables();
    } catch (err) {
      console.error(err);
      setError("Failed to delete table");
    }
  };

  const startEdit = (table) => {
    setEditId(table.id);
    setEditNumber(table.number);
    setEditCapacity(table.capacity);
    setEditType(table.type.toString());
  };

  const cancelEdit = () => {
    setEditId(null);
    setEditNumber(""); setEditCapacity(""); setEditType("0");
  };

  const updateTable = async (id) => {
    if (!editNumber || !editCapacity) return alert("Fill all fields");
    try {
      await api.put(`/Table/${id}`, { 
        number: parseInt(editNumber), 
        capacity: parseInt(editCapacity), 
        type: parseInt(editType) 
      });
      cancelEdit();
      fetchTables();
    } catch (err) {
      console.error(err);
      setError("Failed to update table");
    }
  };

  const containerStyle = { padding: "20px", fontFamily: "Arial, sans-serif", maxWidth: "900px", margin: "0 auto" };
  const tableStyle = { width: "100%", borderCollapse: "collapse", marginTop: "20px" };
  const thTdStyle = { border: "1px solid #ddd", padding: "10px", textAlign: "left" };
  const headerStyle = { backgroundColor: "#f4f4f4" };
  const buttonStyle = { padding: "5px 10px", marginLeft: "5px", border: "none", borderRadius: "4px", cursor: "pointer" };
  const addButtonStyle = { ...buttonStyle, backgroundColor: "#4CAF50", color: "white" };
  const updateButtonStyle = { ...buttonStyle, backgroundColor: "#2196F3", color: "white" };
  const deleteButtonStyle = { ...buttonStyle, backgroundColor: "#f44336", color: "white" };
  const cancelButtonStyle = { ...buttonStyle, backgroundColor: "#777", color: "white" };
  const inputStyle = { padding: "5px", borderRadius: "4px", border: "1px solid #ccc", marginRight: "5px" };
  const selectStyle = { padding: "5px", borderRadius: "4px", border: "1px solid #ccc", marginRight: "5px" };

  return (
    <div style={containerStyle}>
      <h2>Tables Management</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* Add new table */}
      <div style={{ marginBottom: "20px" }}>
        <input placeholder="Number" value={number} onChange={e => setNumber(e.target.value)} style={inputStyle} />
        <input placeholder="Capacity" value={capacity} onChange={e => setCapacity(e.target.value)} style={inputStyle} />
        <select value={type} onChange={e => setType(e.target.value)} style={selectStyle}>
          {tableTypes.map((tt, index) => <option key={index} value={index}>{tt}</option>)}
        </select>
        <button onClick={createTable} style={addButtonStyle}>Add Table</button>
      </div>

      {/* Tables table */}
      <table style={tableStyle}>
        <thead style={headerStyle}>
          <tr>
            <th style={thTdStyle}>ID</th>
            <th style={thTdStyle}>Number</th>
            <th style={thTdStyle}>Capacity</th>
            <th style={thTdStyle}>Type</th>
            <th style={thTdStyle}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tables.map(t => (
            <tr key={t.id}>
              <td style={thTdStyle}>{t.id}</td>
              <td style={thTdStyle}>
                {editId === t.id ? <input value={editNumber} onChange={e => setEditNumber(e.target.value)} style={inputStyle} /> : t.number}
              </td>
              <td style={thTdStyle}>
                {editId === t.id ? <input value={editCapacity} onChange={e => setEditCapacity(e.target.value)} style={inputStyle} /> : t.capacity}
              </td>
              <td style={thTdStyle}>
                {editId === t.id ? (
                  <select value={editType} onChange={e => setEditType(e.target.value)} style={selectStyle}>
                    {tableTypes.map((tt, index) => <option key={index} value={index}>{tt}</option>)}
                  </select>
                ) : typeMap[t.type]}
              </td>
              <td style={{ ...thTdStyle, display: "flex", gap: "5px" }}>
                {editId === t.id ? (
                  <>
                    <button onClick={() => updateTable(t.id)} style={updateButtonStyle}>Save</button>
                    <button onClick={cancelEdit} style={cancelButtonStyle}>Cancel</button>
                  </>
                ) : (
                  <>
                    <button onClick={() => startEdit(t)} style={updateButtonStyle}>Edit</button>
                    <button onClick={() => deleteTable(t.id)} style={deleteButtonStyle}>Delete</button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Tables;
