

import React, { useState, useEffect, useRef } from "react";
import Navbar from "../components/Navbar";
import {
  FaMotorcycle,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaBox,
  FaRupeeSign,
} from "react-icons/fa";
import { io } from "socket.io-client";

export default function DeliveryDashboard() {
  const delivery = JSON.parse(localStorage.getItem("deliveryPartner"));

  const [available, setAvailable] = useState(true);
  const [location, setLocation] = useState(null);
  const [deliveries, setDeliveries] = useState([]);

  const socketRef = useRef(null);

  /* ---------------- SOCKET INIT ---------------- */
  useEffect(() => {
    socketRef.current = io("http://localhost:5001");

    socketRef.current.emit("joinDeliveryRoom", delivery?.id);

    // receive NGO delivery requests
    socketRef.current.on("newDeliveryRequest", (data) => {
      setDeliveries((prev) => [data, ...prev]);
    });

    return () => {
      socketRef.current.disconnect();
    };
  }, []);

  /* ---------------- ACCEPT DELIVERY ---------------- */
  const acceptDelivery = (orderId) => {
    socketRef.current.emit("acceptDelivery", {
      orderId,
      deliveryId: delivery?.id,
    });

    setDeliveries((prev) =>
      prev.filter((d) => d.orderId !== orderId)
    );
  };

  /* ---------------- LOCATION ---------------- */
  const handleLocation = () => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
      },
      () => alert("Enable location access")
    );
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center relative"
      style={{
        backgroundImage:
          "url('https://i.pinimg.com/1200x/bc/0c/f5/bc0cf5466fa25a34f89e2428009dd017.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>

      <Navbar />

      <div className="relative z-10 pt-28 px-6 max-w-6xl mx-auto text-white">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-3xl font-semibold">
              Welcome, {delivery?.name || "Delivery Partner"}
            </h2>
            <p className="text-gray-300">Delivery Partner Dashboard</p>
          </div>

          <button
            onClick={() => setAvailable(!available)}
            className={`px-5 py-2 rounded-full font-medium transition ${
              available ? "bg-green-500" : "bg-red-500"
            }`}
          >
            {available ? "Available" : "Offline"}
          </button>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white/10 p-5 rounded-2xl flex items-center gap-4">
            <FaCheckCircle className="text-green-400 text-3xl" />
            <div>
              <p className="text-gray-300">Completed</p>
              <h3 className="text-2xl font-semibold">12</h3>
            </div>
          </div>

          <div className="bg-white/10 p-5 rounded-2xl flex items-center gap-4">
            <FaBox className="text-blue-400 text-3xl" />
            <div>
              <p className="text-gray-300">Active</p>
              <h3 className="text-2xl font-semibold">{deliveries.length}</h3>
            </div>
          </div>

          <div className="bg-white/10 p-5 rounded-2xl flex items-center gap-4">
            <FaRupeeSign className="text-yellow-400 text-3xl" />
            <div>
              <p className="text-gray-300">Earnings</p>
              <h3 className="text-2xl font-semibold">₹320</h3>
            </div>
          </div>
        </div>

        {/* MAP */}
        <div className="bg-white/10 p-6 rounded-2xl mb-6">
          <h3 className="flex items-center gap-2 text-lg mb-4">
            <FaMapMarkerAlt className="text-red-400" />
            Live Location
          </h3>

          <div className="w-full h-64 bg-black/30 rounded-xl flex items-center justify-center">
            {!location ? (
              <p className="text-gray-400">Location not set</p>
            ) : (
              <FaMotorcycle className="text-5xl animate-bounce" />
            )}
          </div>

          <button
            onClick={handleLocation}
            className="mt-4 bg-white text-black px-5 py-2 rounded-lg"
          >
            Set My Location
          </button>
        </div>

        {/* DELIVERIES */}
        <div className="bg-white/10 p-6 rounded-2xl">
          <h3 className="text-lg mb-4">Live Delivery Requests</h3>

          {deliveries.length === 0 ? (
            <p className="text-gray-400">No requests yet...</p>
          ) : (
            deliveries.map((d, i) => (
              <div
                key={i}
                className="bg-black/30 p-4 rounded-xl mb-3"
              >
                <h4 className="font-semibold">{d.title}</h4>

                <p className="text-gray-300">
                  📍 {d.ngoLocation}
                </p>

                <p className="text-gray-400 text-sm">
                  Drop: {d.orphanageLocation}
                </p>

                <button
                  onClick={() => acceptDelivery(d.orderId)}
                  className="mt-3 bg-green-500 px-4 py-1 rounded"
                >
                  Accept Delivery
                </button>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}


