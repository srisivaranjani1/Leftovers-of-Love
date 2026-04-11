import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);

  // const fetchNotifications = async () => {
  //   const res = await fetch("http://localhost:5001/api/notifications", {
  //     headers: {
  //       Authorization: `Bearer ${localStorage.getItem("token")}`
  //     }
  //   });

  //   const data = await res.json();
  //   // setNotifications(data);
  //       if (Array.isArray(data)) {
  //     setNotifications(data);
  //   } else {
  //     console.error("Invalid data:", data);
  //     setNotifications([]);
  //   }
  // };

  const fetchNotifications = async () => {
  try {
    const res = await fetch("http://localhost:5001/api/notifications", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      }
    });

    if (!res.ok) {
      console.error("API ERROR:", res.status);
      setNotifications([]);
      return;
    }

    const data = await res.json();

    if (Array.isArray(data)) {
      setNotifications(data);
    } else {
      setNotifications([]);
    }
  } catch (err) {
    console.error(err);
    setNotifications([]);
  }
};

  const markRead = async (id) => {
    await fetch(
      `http://localhost:5001/api/notifications/${id}/read`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      }
    );

    fetchNotifications();
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  return (
    <div
      className="min-h-screen bg-cover bg-center relative"
      style={{
        backgroundImage:
          "url('https://i.pinimg.com/1200x/37/7d/4e/377d4ee0cee122b23349979b7e053249.jpg')"
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>

      <Navbar />

      <div className="relative pt-32 max-w-3xl mx-auto px-6 text-white">
        <h1 className="text-3xl font-bold mb-8">🔔 Notifications</h1>

        {notifications.length === 0 ? (
          <div className="text-center text-gray-300">
            No notifications yet
          </div>
        ) : (
          notifications.map((n) => (
            <div
              key={n.id}
              onClick={() => markRead(n.id)}
              className={`mb-4 p-5 rounded-2xl backdrop-blur-lg border shadow-xl cursor-pointer transition hover:scale-[1.02]
              ${
                n.isRead
                  ? "bg-white/10 border-white/20"
                  : "bg-blue-500/30 border-blue-300"
              }`}
            >
              <p className="text-lg">{n.message}</p>

              <span className="text-sm text-gray-300">
                {new Date(n.createdAt).toLocaleString()}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}