import React, { useState } from "react";
import api from "../services/api";

function PaymentCalculations() {
  const [orderId, setOrderId] = useState("");
  const [payments, setPayments] = useState([]);

  const calculate = async () => {
    if(!orderId) return;
    const res = await api.get(`/PaymentCalculation?orderId=${orderId}`);
    setPayments(res.data);
  };

  return (
    <div style={{ padding:"20px" }}>
      <h2>Payment Calculations</h2>
      <div style={{ marginBottom:"10px" }}>
        <input placeholder="Order ID" value={orderId} onChange={e=>setOrderId(e.target.value)} style={{ marginRight:"5px" }} />
        <button onClick={calculate}>Calculate</button>
      </div>

      <table border="1" cellPadding="5" style={{ width:"100%", borderCollapse:"collapse" }}>
        <thead>
          <tr><th>Item</th><th>Price</th><th>Quantity</th><th>Total</th></tr>
        </thead>
        <tbody>
          {payments.map((p,i)=>(
            <tr key={i}><td>{p.menuItemName}</td><td>{p.price}</td><td>{p.quantity}</td><td>{p.total}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PaymentCalculations;
