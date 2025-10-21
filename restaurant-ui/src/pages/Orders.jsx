import React, { useEffect, useState } from "react";
import api from "../services/api";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [tableId, setTableId] = useState("");
  const [status, setStatus] = useState("New");
  const [tables, setTables] = useState([]);

  const fetchData = async () => {
    const [ordersRes, tablesRes] = await Promise.all([
      api.get("/Order"),
      api.get("/Table")
    ]);
    setOrders(ordersRes.data);
    setTables(tablesRes.data);
  };

  const createOrder = async () => {
    if (!tableId) return alert("Select a table");
    await api.post("/Order", { tableId: parseInt(tableId), status });
    setTableId(""); setStatus("New");
    fetchData();
  };

  const deleteOrder = async (id) => {
    await api.delete(`/Order?id=${id}`);
    fetchData();
  };

  useEffect(() => { fetchData(); }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Orders</h2>
      <div style={{ marginBottom: "10px" }}>
        <select value={tableId} onChange={e=>setTableId(e.target.value)} style={{ marginRight: "5px" }}>
          <option value="">Select Table</option>
          {tables.map(t=> <option key={t.id} value={t.id}>Table #{t.number}</option>)}
        </select>
        <select value={status} onChange={e=>setStatus(e.target.value)} style={{ marginRight: "5px" }}>
          <option value="New">New</option>
          <option value="InProgress">InProgress</option>
          <option value="Completed">Completed</option>
        </select>
        <button onClick={createOrder}>Add Order</button>
      </div>

      <table border="1" cellPadding="5" style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Table</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(o=>(
            <tr key={o.id}>
              <td>{o.id}</td>
              <td>{o.tableId}</td>
              <td>{o.status}</td>
              <td>
                <button onClick={()=>deleteOrder(o.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Orders;
