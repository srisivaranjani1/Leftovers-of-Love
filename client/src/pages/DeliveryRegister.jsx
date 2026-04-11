import React, { useState } from "react";
import Navbar from "../components/Navbar";

export default function DeliveryRegister() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    vehicleType: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5001/api/delivery-auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (!res.ok) return alert(data.message);

    alert("Registered successfully!");
    window.location.href = "/delivery-login";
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

      <div className="relative flex items-center justify-center min-h-screen px-4">
        <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-3xl p-10 text-white">

          <h2 className="text-3xl font-semibold text-center mb-2">
            Delivery Register
          </h2>

          <p className="text-center text-gray-200 mb-6">
            Join as a delivery partner
          </p>

          <form onSubmit={handleSubmit} className="space-y-3">

            <input name="name" placeholder="Name"
              onChange={handleChange}
              className="w-full bg-white/20 border border-white/30 px-4 py-2 rounded-lg" />

            <input name="email" placeholder="Email"
              onChange={handleChange}
              className="w-full bg-white/20 border border-white/30 px-4 py-2 rounded-lg" />

            <input name="password" type="password" placeholder="Password"
              onChange={handleChange}
              className="w-full bg-white/20 border border-white/30 px-4 py-2 rounded-lg" />

            <input name="phone" placeholder="Phone"
              onChange={handleChange}
              className="w-full bg-white/20 border border-white/30 px-4 py-2 rounded-lg" />

            <input name="vehicleType" placeholder="Vehicle Type"
              onChange={handleChange}
              className="w-full bg-white/20 border border-white/30 px-4 py-2 rounded-lg" />

            <button className="w-full bg-white text-gray-900 py-2.5 rounded-full font-medium hover:scale-105 transition mt-2">
              Register
            </button>
          </form>

        </div>
      </div>
    </div>
  );
}