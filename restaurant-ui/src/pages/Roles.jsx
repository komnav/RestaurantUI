import React, { useEffect, useState } from "react";
import api from "../services/api";

function Roles() {
  const [roles, setRoles] = useState([]);
  const [newRole, setNewRole] = useState("");
  const [editRole, setEditRole] = useState("");
  const [error, setError] = useState("");

  const fetchRoles = async () => {
    try {
      const res = await api.get("/Role");
      setRoles(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch roles");
    }
  };

  useEffect(() => {
    fetchRoles();
  }, []);

  const createRole = async () => {
    if (!newRole) return;
    try {
      await api.post("/Role", JSON.stringify(newRole), {
        headers: { "Content-Type": "application/json" },
      });
      setNewRole("");
      fetchRoles();
    } catch (err) {
      console.error(err);
      setError("Failed to create role");
    }
  };

  const deleteRole = async (role) => {
    try {
      await api.delete(`/Role/${role}`);
      fetchRoles();
    } catch (err) {
      console.error(err);
      setError("Failed to delete role");
    }
  };

  const updateRole = async (oldRole) => {
    if (!editRole) return;
    try {
      await api.put("/Role", { role: oldRole, newName: editRole });
      setEditRole("");
      fetchRoles();
    } catch (err) {
      console.error(err);
      setError("Failed to update role");
    }
  };

  const containerStyle = {
    padding: "20px",
    fontFamily: "Arial, sans-serif",
    maxWidth: "800px",
    margin: "0 auto",
  };

  const tableStyle = {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "20px",
  };

  const thTdStyle = {
    border: "1px solid #ddd",
    padding: "10px",
    textAlign: "left",
  };

  const headerStyle = {
    backgroundColor: "#f4f4f4",
  };

  const buttonStyle = {
    padding: "5px 10px",
    marginLeft: "5px",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  };

  const addButtonStyle = {
    ...buttonStyle,
    backgroundColor: "#4CAF50",
    color: "white",
  };

  const updateButtonStyle = {
    ...buttonStyle,
    backgroundColor: "#2196F3",
    color: "white",
  };

  const deleteButtonStyle = {
    ...buttonStyle,
    backgroundColor: "#f44336",
    color: "white",
  };

  const inputStyle = {
    padding: "5px",
    borderRadius: "4px",
    border: "1px solid #ccc",
  };

  return (
    <div style={containerStyle}>
      <h2>Roles Management</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* Add new role */}
      <div style={{ marginBottom: "20px" }}>
        <input
          placeholder="New Role Name"
          value={newRole}
          onChange={(e) => setNewRole(e.target.value)}
          style={inputStyle}
        />
        <button onClick={createRole} style={addButtonStyle}>
          Add Role
        </button>
      </div>

      {/* Roles table */}
      <table style={tableStyle}>
        <thead style={headerStyle}>
          <tr>
            <th style={thTdStyle}>Role Name</th>
            <th style={thTdStyle}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {roles.map((r) => (
            <tr key={r}>
              <td style={thTdStyle}>{r}</td>
              <td style={{ ...thTdStyle, display: "flex", gap: "5px" }}>
                <input
                  placeholder="New Name"
                  value={editRole}
                  onChange={(e) => setEditRole(e.target.value)}
                  style={inputStyle}
                />
                <button onClick={() => updateRole(r)} style={updateButtonStyle}>
                  Update
                </button>
                <button onClick={() => deleteRole(r)} style={deleteButtonStyle}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Roles;
