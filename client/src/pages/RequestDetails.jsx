import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";

const RequestDetails = () => {
  const { id } = useParams();
  const [request, setRequest] = useState(null);

 
  

useEffect(() => {
  const fetchRequest = async () => {
    try {
      const res = await fetch(
        `http://localhost:5001/api/requests/${id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      const data = await res.json(); // ✅ data declared properly
      console.log("DETAIL DATA:", data); 
      setRequest(data);

    } catch (error) {
      console.error("Error fetching request details:", error);
    }
  };

  fetchRequest();
}, [id]);

  if (!request) return <div className="text-white mt-32 text-center">Loading...</div>;

  return (
    <div
      className="min-h-screen bg-cover bg-center relative"
      style={{
        backgroundImage:
          "url('https://i.pinimg.com/1200x/37/7d/4e/377d4ee0cee122b23349979b7e053249.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>

      <Navbar />

      <div className="relative max-w-4xl mx-auto pt-32 text-white">
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-10 rounded-3xl shadow-2xl">
          
          <h1 className="text-3xl font-bold mb-6">{request.title}</h1>

          <p className="mb-6 text-gray-300">{request.description}</p>

          <div className="grid md:grid-cols-2 gap-6">
            <p><strong>Category:</strong> {request.category}</p>
            <p><strong>Quantity:</strong> {request.quantity}</p>
            <p><strong>Status:</strong> {request.status}</p>
            <p><strong>Address:</strong> {request.address}</p>
            <p><strong>Contact:</strong> {request.contact}</p>
          </div>
          <div className="mt-6">

          <h2 className="text-xl font-semibold mb-3">📍 Location</h2>

          <iframe
            title="map"
            width="100%"
            height="350"
            className="rounded-xl"
            loading="lazy"
            src={`https://www.google.com/maps?q=${encodeURIComponent(
              request.address
            )}&output=embed`}
          ></iframe>

        </div>

        </div>
      </div>
    </div>
  );
};

export default RequestDetails;