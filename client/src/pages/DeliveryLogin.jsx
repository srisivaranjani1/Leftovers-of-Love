import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function DeliveryLogin() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5001/api/delivery-auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const data = await res.json();

    if (!res.ok) return alert(data.message);

    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("role");

    localStorage.setItem("deliveryToken", data.token);
    localStorage.setItem("deliveryPartner", JSON.stringify(data.partner));

    navigate("/delivery-dashboard");
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center relative"
      style={{
        backgroundImage:
          "url('https://i.pinimg.com/1200x/bc/0c/f5/bc0cf5466fa25a34f89e2428009dd017.jpg')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>

      <Navbar />

      {/* Center Box */}
      <div className="relative flex items-center justify-center min-h-screen px-4">
        <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-3xl p-10 text-white">
          
          <h2 className="text-3xl font-semibold text-center mb-2">
            Delivery Login
          </h2>

          <p className="text-center text-gray-200 mb-6">
            Access your delivery dashboard
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              name="email"
              placeholder="Email"
              onChange={handleChange}
              className="w-full bg-white/20 border border-white/30 px-4 py-2 rounded-lg focus:outline-none"
            />

            <input
              name="password"
              type="password"
              placeholder="Password"
              onChange={handleChange}
              className="w-full bg-white/20 border border-white/30 px-4 py-2 rounded-lg focus:outline-none"
            />

            <button className="w-full bg-white text-gray-900 py-2.5 rounded-full font-medium hover:scale-105 transition">
              Login
            </button>
          </form>

          <p className="text-center text-sm mt-4 text-gray-200">
            New here?{" "}
            <a href="/delivery-register" className="underline">
              Register
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}