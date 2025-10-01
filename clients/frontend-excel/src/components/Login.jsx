import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const Login = () => {
  const [form, setForm] = useState({ username: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const res = await API.post("login/", form);
    console.log(res)
    // ✅ Use "token", not "access"
    localStorage.setItem("token", res.data.access);
    navigate("/");
  } catch (err) {
    alert("Login failed");
    console.error(err.response?.data || err.message);
  }
  };

  return (
    <div className="w-full max-w-md p-8 bg-white rounded shadow-md">
  <h2 className="text-2xl font-bold mb-6 text-center text-[#8b4513]">Login</h2>
  <form className="space-y-4" onSubmit={handleSubmit}>
    <input
      className="w-full p-2 border border-[#8b4513] rounded"
      name="username"
      placeholder="Username"
      value={form.username}
      onChange={handleChange}
      required
    />
    <input
      className="w-full p-2 border border-[#8b4513] rounded"
      name="password"
      type="password"
      placeholder="Password"
      value={form.password}
      onChange={handleChange}
      required
    />
    <button
      className="w-full bg-[#8b4513] text-white py-2 rounded hover:opacity-90 transition"
      type="submit"
    >
      Login
    </button>
  </form>
</div>

  );
};

export default Login;
