import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login({ onLogin }) {
  const [emailOrUsername, setEmailOrUsername] = useState(""); // можно вводить email или username
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      // Запрос на login
      const response = await axios.post("https://localhost:7252/login", {
        email: emailOrUsername, // если бэкенд принимает username вместо email, можно изменить ключ
        password
      });

      const token = response.data.token;

      // Сохраняем токен в localStorage и уведомляем Root.jsx
      localStorage.setItem("token", token);
      onLogin(token);

      // Настраиваем axios для всех последующих запросов
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;

      navigate("/"); // переходим на главную страницу панели
    } catch (err) {
      setError(err.response?.data?.title || err.message);
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "50px auto", padding: 20, border: "1px solid #ccc", borderRadius: 8 }}>
      <h2 style={{ marginBottom: 20 }}>Login</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <input
          type="text"
          placeholder="Email or Username"
          value={emailOrUsername}
          onChange={(e) => setEmailOrUsername(e.target.value)}
          required
          style={{ padding: 10, borderRadius: 4, border: "1px solid #ccc" }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ padding: 10, borderRadius: 4, border: "1px solid #ccc" }}
        />
        <button
          type="submit"
          style={{ padding: 10, borderRadius: 4, backgroundColor: "#007bff", color: "white", border: "none" }}
        >
          Login
        </button>
      </form>
    </div>
  );
}
