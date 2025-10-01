import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const Register = () => {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("register/", form);
      alert("Registered! Please login.");
      navigate("/login");
    } catch (err) {
      alert("Registration failed: " + JSON.stringify(err.response?.data));
    }
  };

  return (
    <div className="w-full max-w-md p-8 bg-white rounded shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center text-[#8b4513]">
        Register
      </h2>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <input
          className="w-full p-2 border border-[#8b4513] rounded focus:outline-none focus:ring-2 focus:ring-[#8b4513]"
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          required
        />
        <input
          className="w-full p-2 border border-[#8b4513] rounded focus:outline-none focus:ring-2 focus:ring-[#8b4513]"
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          className="w-full p-2 border border-[#8b4513] rounded focus:outline-none focus:ring-2 focus:ring-[#8b4513]"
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
          Register
        </button>
      </form>
    </div>
  );
};

export default Register;

