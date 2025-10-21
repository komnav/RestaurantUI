import React from "react";
import { Link, Outlet } from "react-router-dom";

export default function App() {
  return (
    <div style={{ padding: 20, fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ marginBottom: 20 }}>🍽️ Restaurant Admin Panel</h1>
      <nav style={{ marginBottom: 20, display: "flex", gap: "10px" }}>
        <Link to="/roles">Roles</Link>
        <Link to="/tables">Tables</Link>
        <Link to="/menu">Menu</Link>
        <Link to="/categories">Categories</Link>
        <Link to="/orders">Orders</Link>
        <Link to="/order-details">Order Details</Link>
        <Link to="/reservations">Reservations</Link>
        <Link to="/payments">Payments</Link>
      </nav>
      <div style={{
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "20px",
        backgroundColor: "#f9f9f9",
      }}>
        <Outlet />
      </div>
    </div>
  );
}
