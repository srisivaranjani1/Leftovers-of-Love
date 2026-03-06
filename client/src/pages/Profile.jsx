import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch("http://localhost:5001/api/auth/me", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });

        const data = await res.json();
        if (res.ok) {
          setUser(data);
          setFormData(data);
        }
      } catch (err) {
        console.error("Failed to load profile");
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (!user) return <div className="text-center mt-20">Loading...</div>;


return (
  <div
    className="min-h-screen bg-cover bg-center relative"
   
    style={{
      backgroundImage:
       "url('https://i.pinimg.com/1200x/37/7d/4e/377d4ee0cee122b23349979b7e053249.jpg')",  
    }}
  >
    {/* Dark Overlay */}
    <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>

    <Navbar />

    {/* Main Container */}
    <div className="relative flex items-center justify-center min-h-screen px-6 py-20">
      
      <div className="w-full max-w-4xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-3xl p-10 text-white">
        
        {/* Logo Section */}
        <div className="flex flex-col items-center -mt-20">
          <div className="w-32 h-32 rounded-full bg-white text-gray-800 flex items-center justify-center text-4xl font-bold shadow-xl border-4 border-white">
            {user.organizationName?.charAt(0)}
          </div>

          <h2 className="mt-4 text-3xl font-semibold tracking-wide">
            {user.organizationName}
          </h2>

          <span className="mt-2 px-4 py-1 bg-white/20 rounded-full text-sm">
            {user.role}
          </span>
        </div>

        {/* Divider */}
        <div className="my-10 border-t border-white/20"></div>

        {/* Details Section */}
        <div className="grid md:grid-cols-2 gap-8 text-sm">
          <div>
            <label className="block text-gray-300 mb-1">
              Contact Person
            </label>
            <input
              type="text"
              name="contactPerson"
              value={formData.contactPerson || ""}
              onChange={handleChange}
              disabled={!editing}
              className="w-full bg-white/20 border border-white/30 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-white"
            />
          </div>

          <div>
            <label className="block text-gray-300 mb-1">
              Email
            </label>
            <input
              type="text"
              name="email"
              value={formData.email || ""}
              onChange={handleChange}
              disabled={!editing}
              className="w-full bg-white/20 border border-white/30 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-white"
            />
          </div>

          <div>
            <label className="block text-gray-300 mb-1">
              Phone
            </label>
            <input
              type="text"
              name="phone"
              value={formData.phone || ""}
              onChange={handleChange}
              disabled={!editing}
              className="w-full bg-white/20 border border-white/30 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-white"
            />
          </div>

          <div>
            <label className="block text-gray-300 mb-1">
              Username
            </label>
            <input
              type="text"
              name="username"
              value={formData.username || ""}
              disabled
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 cursor-not-allowed"
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-10 text-center">
          {!editing ? (
            <button
              onClick={() => setEditing(true)}
              className="px-8 py-3 bg-white text-gray-900 font-medium rounded-full hover:scale-105 transition-all duration-300"
            >
              Edit Profile
            </button>
          ) : (
            <button
              onClick={() => setEditing(false)}
              className="px-8 py-3 bg-green-500 text-white font-medium rounded-full hover:scale-105 transition-all duration-300"
            >
              Save Changes
            </button>
          )}
        </div>
      </div>
    </div>
  </div>
);
}