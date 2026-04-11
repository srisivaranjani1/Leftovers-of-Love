import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function LandingPage() {
  return (
    <div
      className="min-h-screen bg-cover bg-center relative"
      style={{
        backgroundImage:
          "url('https://images.pexels.com/photos/14325742/pexels-photo-14325742.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Navbar */}
      <Navbar />

      {/* Hero Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-4">
        <div className="w-full max-w-4xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-3xl p-12 text-white text-center">
       
        {/* <div className="max-w-xl w-full bg-white/80 backdrop-blur-md rounded-2xl shadow-2xl p-10 text-center"> */}
          <h1 className="text-3xl md:text-4xl font-semibold text-white-900 mb-3">
            Leftovers of Love
          </h1>

          <p className="text-white-700 text-lg mb-2">
            Turning surplus into support.
          </p>

          <p className="text-white-600 mb-8">
            A collaboration platform connecting NGOs and orphanages with people who care.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="bg-gray-900 text-white px-6 py-3 rounded-xl hover:bg-black transition"
            >
              Register
            </Link>
            <Link
              to="/login"
              className="bg-gray-900 text-white border border-gray-800 text-gray-800 px-6 py-3 rounded-xl hover:bg-gray-900 hover:text-white transition"
            >
              Login
            </Link>
            <Link
              to="/delivery-login"
              className="bg-gray-900 text-white border border-gray-800 text-gray-800 px-6 py-3 rounded-xl hover:bg-gray-900 hover:text-white transition"
            >
             Join as Delivery Partner
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
