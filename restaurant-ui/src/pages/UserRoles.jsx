import React, { useEffect, useState } from "react";
import api from "../services/api";

function UserRoles() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState("");
  const [selectedRole, setSelectedRole] = useState("");
  const [roles, setRoles] = useState([]);

  const fetchData = async () => {
    const [usersRes, rolesRes] = await Promise.all([
      api.get("/UserRoles"),
      api.get("/Role")
    ]);
    setUsers(usersRes.data);
    setRoles(rolesRes.data);
  };

  useEffect(()=>{ fetchData(); }, []);

  const linkRole = async () => {
    if(!selectedUser || !selectedRole) return;
    await api.post("/UserRoles", { idUser: parseInt(selectedUser), role: selectedRole });
    fetchData();
  };

  const unlinkRole = async (userId, role) => {
    await api.delete(`/UserRoles/${userId}/${role}`);
    fetchData();
  };

  return (
    <div style={{ padding:"20px" }}>
      <h2>User Roles</h2>
      <div style={{ marginBottom:"10px" }}>
        <select value={selectedUser} onChange={e=>setSelectedUser(e.target.value)} style={{ marginRight:"5px" }}>
          <option value="">Select User</option>
          {users.map(u=> <option key={u.id} value={u.id}>{u.userName}</option>)}
        </select>
        <select value={selectedRole} onChange={e=>setSelectedRole(e.target.value)} style={{ marginRight:"5px" }}>
          <option value="">Select Role</option>
          {roles.map(r=> <option key={r} value={r}>{r}</option>)}
        </select>
        <button onClick={linkRole}>Link Role</button>
      </div>

      <table border="1" cellPadding="5" style={{ width:"100%", borderCollapse:"collapse" }}>
        <thead>
          <tr><th>User</th><th>Email</th><th>Roles</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {users.map(u=>(
            <tr key={u.id}>
              <td>{u.userName}</td>
              <td>{u.email}</td>
              <td>{u.roles?.join(", ")}</td>
              <td>
                {u.roles?.map(r=><button key={r} onClick={()=>unlinkRole(u.id,r)} style={{ marginRight:"2px" }}>Unlink {r}</button>)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UserRoles;
