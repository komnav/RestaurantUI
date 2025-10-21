import React, { useEffect, useState } from "react";
import api from "../services/api";

function OrderDetails() {
  const [details, setDetails] = useState([]);
  const [orders, setOrders] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [orderId, setOrderId] = useState("");
  const [menuItemId, setMenuItemId] = useState("");
  const [quantity, setQuantity] = useState("");

  const fetchData = async () => {
    const [detailsRes, ordersRes, menuRes] = await Promise.all([
      api.get("/OrderDetail"),
      api.get("/Order"),
      api.get("/MenuItem")
    ]);
    setDetails(detailsRes.data);
    setOrders(ordersRes.data);
    setMenuItems(menuRes.data);
  };

  useEffect(()=>{ fetchData(); }, []);

  const createDetail = async () => {
    if (!orderId || !menuItemId || !quantity) return;
    await api.post("/OrderDetail", { orderId: parseInt(orderId), menuItemId: parseInt(menuItemId), quantity: parseInt(quantity) });
    setOrderId(""); setMenuItemId(""); setQuantity("");
    fetchData();
  };

  const deleteDetail = async (id) => {
    await api.delete(`/OrderDetail?id=${id}`);
    fetchData();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Order Details</h2>
      <div style={{ marginBottom: "10px" }}>
        <select value={orderId} onChange={e=>setOrderId(e.target.value)} style={{ marginRight: "5px" }}>
          <option value="">Select Order</option>
          {orders.map(o=><option key={o.id} value={o.id}>Order #{o.id}</option>)}
        </select>
        <select value={menuItemId} onChange={e=>setMenuItemId(e.target.value)} style={{ marginRight: "5px" }}>
          <option value="">Select Menu Item</option>
          {menuItems.map(m=><option key={m.id} value={m.id}>{m.name}</option>)}
        </select>
        <input placeholder="Quantity" value={quantity} onChange={e=>setQuantity(e.target.value)} style={{ marginRight: "5px" }} />
        <button onClick={createDetail}>Add</button>
      </div>

      <table border="1" cellPadding="5" style={{ width:"100%", borderCollapse:"collapse" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Order</th>
            <th>Menu Item</th>
            <th>Quantity</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {details.map(d=>(
            <tr key={d.id}>
              <td>{d.id}</td>
              <td>{d.orderId}</td>
              <td>{d.menuItemName || d.menuItemId}</td>
              <td>{d.quantity}</td>
              <td>
                <button onClick={()=>deleteDetail(d.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default OrderDetails;
