import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import { saveAuth } from "../utils/auth";   



export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [err, setErr] = useState("");
  const nav = useNavigate();

  const onChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setErr("");

    try {
      const res = await api.post("/auth/login", form);
      saveAuth(res.data.token, res.data.user);
      nav("/dashboard");
    } catch (error) {
      setErr(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        alignItems: "center",
        justifyContent: "center",
        background: "#f3f4f6",
        padding: "20px",
      }}
    >
      <div
        style={{
          display: "flex",
          maxWidth: "900px",
          width: "100%",
          background: "#fff",
          borderRadius: "12px",
          overflow: "hidden",
          boxShadow: "0 6px 25px rgba(0,0,0,0.1)",
        }}
      >
        {/* Left Image Section */}
        <div
          style={{
            flex: 1,
            backgroundImage:
              "url('https://ibb.co/DfpKDr5n')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        ></div>

        {/* Login Form */}
        <div
          style={{
            flex: 1,
            padding: "40px",
          }}
        >
          <h2 style={{ marginBottom: "10px" }}>Welcome Back</h2>
          <p style={{ marginBottom: "25px", color: "#666" }}>
            Login to access FarmConnect
          </p>

          <form onSubmit={submit}>
            <label>Email</label>
            <input
              name="email"
              value={form.email}
              onChange={onChange}
              style={inputStyle}
            />

            <label>Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={onChange}
              style={inputStyle}
            />

            {err && <div style={{ color: "red", marginBottom: "10px" }}>{err}</div>}

            <button type="submit" style={buttonStyle}>
              Login
            </button>
          </form>

          <p style={{ marginTop: "15px", fontSize: "14px" }}>
            Don't have an account?{" "}
            <span
              style={{ color: "#007bff", cursor: "pointer" }}
              onClick={() => nav("/register")}
            >
              Create one
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px 14px",
  marginBottom: "15px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  fontSize: "15px",
};

const buttonStyle = {
  width: "100%",
  padding: "12px",
  background: "#007bff",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontSize: "16px",
  fontWeight: "bold",
};
