import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from "react-router-dom";

import App from "./App";
import Login from "./pages/Login";
import Roles from "./pages/Roles";
import Tables from "./pages/Tables";
import Menu from "./pages/Menu";
import MenuCategoryPage from "./pages/MenuCategoryPage";
import Orders from "./pages/Orders";
import OrderDetails from "./pages/OrderDetails";
import Reservations from "./pages/Reservations";
import PaymentCalculations from "./pages/PaymentCalculations";

function Home({ token }) {
  const navigate = useNavigate();

  if (!token) {
    return (
      <div style={{ textAlign: "center", marginTop: 100 }}>
        <h1>🍽️ Restaurant Admin Panel</h1>
        <button
          onClick={() => navigate("/login")}
          style={{
            padding: "10px 20px",
            fontSize: 16,
            borderRadius: 5,
            border: "none",
            backgroundColor: "#007bff",
            color: "white",
            cursor: "pointer"
          }}
        >
          Login
        </button>
      </div>
    );
  }

  return <Navigate to="/roles" />; // если авторизован, сразу на /roles
}

function Root() {
  const [token, setToken] = useState(localStorage.getItem("token"));

  const handleLogin = (newToken) => {
    localStorage.setItem("token", newToken);
    setToken(newToken);
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home token={token} />} />
        <Route path="/login" element={<Login onLogin={handleLogin} />} />

        {/* Главные страницы после логина */}
        {token && (
          <Route path="/" element={<App />}>
            <Route path="roles" element={<Roles />} />
            <Route path="tables" element={<Tables />} />
            <Route path="menu" element={<Menu />} />
            <Route path="categories" element={<MenuCategoryPage />} />
            <Route path="orders" element={<Orders />} />
            <Route path="order-details" element={<OrderDetails />} />
            <Route path="reservations" element={<Reservations />} />
            <Route path="payments" element={<PaymentCalculations />} />
            <Route index element={<div>Welcome to Admin Panel!</div>} />
          </Route>
        )}

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<Root />);
