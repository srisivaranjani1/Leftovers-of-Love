// import React, { useEffect, useState } from "react";
// import Navbar from "../components/Navbar";
// import { useNavigate } from "react-router-dom";
// import { Building2, User } from "lucide-react";

// const RequestsDashboard = () => {
//   const navigate = useNavigate();

//   const [requests, setRequests] = useState([]);
//   const [showModal, setShowModal] = useState(false);

//   const role = localStorage.getItem("role"); // NGO or ORPHANAGE

//   const [formData, setFormData] = useState({
//     title: "",
//     description: "",
//     category: "",
//     quantity: "",
//     address: "",
//     contact: "",
//   });

//   /* ---------------- FETCH REQUESTS ---------------- */

//   const fetchRequests = async () => {
//     try {
//       const endpoint =
//         role === "ORPHANAGE"
//           ? "http://localhost:5001/api/requests/my-requests"
//           : "http://localhost:5001/api/requests";

//       const res = await fetch(endpoint, {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//       });

//       const data = await res.json();
//       setRequests(data);
//     } catch (err) {
//       console.error("Fetch error:", err);
//     }
//   };

//   useEffect(() => {
//     fetchRequests();
//   }, []);

//   /* ---------------- FORM HANDLING ---------------- */

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   /* ---------------- CREATE REQUEST ---------------- */

//   const handleSubmit = async () => {
//     try {
//       const res = await fetch("http://localhost:5001/api/requests", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//         body: JSON.stringify(formData),
//       });

//       if (res.ok) {
//         setShowModal(false);

//         setFormData({
//           title: "",
//           description: "",
//           category: "",
//           quantity: "",
//           address: "",
//           contact: "",
//         });

//         fetchRequests();
//       }
//     } catch (err) {
//       console.error("Create request error:", err);
//     }
//   };

//   /* ---------------- NGO ACCEPT REQUEST ---------------- */

//   const acceptRequest = async (id, e) => {
//     e.stopPropagation();

//     try {
//       await fetch(`http://localhost:5001/api/requests/${id}/accept`, {
//         method: "PUT",
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//       });

//       fetchRequests();
//     } catch (err) {
//       console.error("Accept error:", err);
//     }
//   };

//   /* ---------------- NGO COMPLETE REQUEST ---------------- */

//   const completeRequest = async (id, e) => {
//     e.stopPropagation();

//     try {
//       await fetch(`http://localhost:5001/api/requests/${id}/complete`, {
//         method: "PUT",
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`,
//         },
//       });

//       fetchRequests();
//     } catch (err) {
//       console.error("Complete error:", err);
//     }
//   };

//   return (
//     <div
//       className="min-h-screen bg-cover bg-center relative"
//       style={{
//         backgroundImage:
//           "url('https://i.pinimg.com/1200x/37/7d/4e/377d4ee0cee122b23349979b7e053249.jpg')",
//       }}
//     >
//       {/* Overlay */}
//       <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>

//       <Navbar />

//       <div className="relative px-10 py-24 text-white">

//         {/* HEADER */}
//         <div className="flex justify-between items-center mb-10">

//           <div>
//             <h1 className="text-3xl font-bold tracking-wide">

//               {role === "ORPHANAGE"
//                 ? "Orphanage Request Manager"
//                 : "NGO Support Dashboard"}

//             </h1>

//             <p className="text-gray-300 text-sm mt-1">

//               {role === "ORPHANAGE"
//                 ? "Create and track help requests for your orphanage"
//                 : "Browse and support requests submitted by orphanages"}

//             </p>
//           </div>

//           {/* CREATE BUTTON ONLY FOR ORPHANAGE */}
//           {role === "ORPHANAGE" && (
//             <button
//               onClick={() => setShowModal(true)}
//               className="bg-white text-gray-900 px-6 py-2 rounded-full shadow-lg hover:scale-105 transition"
//             >
//               + Create Request
//             </button>
//           )}
//         </div>

//         {/* ROLE INFO PANEL */}

//         {role === "ORPHANAGE" && (
//           <div className="mb-8 p-4 bg-white/10 border border-white/20 rounded-xl">
//             <p className="text-gray-300 text-sm">
//               Submit requests for food, medicine, clothes or other support.
//               NGOs will review your requests and provide assistance.
//             </p>
//           </div>
//         )}

//         {role === "NGO" && (
//           <div className="mb-8 p-4 bg-white/10 border border-white/20 rounded-xl">
//             <p className="text-gray-300 text-sm">
//               Explore requests submitted by orphanages and help them by
//               accepting and completing the requests.
//             </p>
//           </div>
//         )}

//         {/* REQUEST CARDS */}

//         {requests.length === 0 ? (

//           <div className="text-center text-gray-300 mt-20">
//             No requests available.
//           </div>

//         ) : (

//           <div className="grid md:grid-cols-3 gap-8">

//             {requests.map((req) => (

//               <div
//                 key={req.id}
//                 onClick={() => navigate(`/requests/${req.id}`)}
//                 className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-xl hover:scale-105 transition cursor-pointer"
//               >

//                 <h2 className="text-xl font-semibold mb-2">
//                   {req.title}
//                 </h2>

//                 <div className="text-xs text-gray-400 mb-3 space-y-1">

//                   <div className="flex items-center gap-2">
//                     <Building2 size={14} className="text-gray-300" />
//                     <span>{req.user?.organizationName}</span>
//                   </div>

//                   <div className="flex items-center gap-2">
//                     <User size={14} className="text-gray-300" />
//                     <span>{req.user?.contactPerson}</span>
//                   </div>

//                 </div>

//                 <p className="text-gray-300 text-sm mb-4">
//                   {req.description}
//                 </p>

//                 <div className="flex justify-between text-sm mb-4">
//                   <span>{req.category}</span>
//                   <span>{req.quantity}</span>
//                 </div>

//                 {/* STATUS BADGE */}

//                 <span
//                   className={`px-3 py-1 rounded-full text-xs font-semibold
//                   ${
//                     req.status === "OPEN"
//                       ? "bg-green-500/30 text-green-300"
//                       : req.status === "IN_PROCESS"
//                       ? "bg-yellow-500/30 text-yellow-300"
//                       : "bg-blue-500/30 text-blue-300"
//                   }
//                 `}
//                 >
//                   {req.status}
//                 </span>

//                 {/* ORPHANAGE STATUS INFO */}

//                 {role === "ORPHANAGE" && (
//                   <div className="mt-3 text-xs text-gray-300">
//                     Track the progress of this request.
//                   </div>
//                 )}

//                 {/* NGO ACTION BUTTONS */}

//                 {/* {role === "NGO" && (
//                   <div className="mt-4 flex gap-3">

//                     {req.status === "OPEN" && (
//                       <button
//                         onClick={(e) => acceptRequest(req.id, e)}
//                         className="bg-yellow-500 text-black px-3 py-1 rounded"
//                       >
//                         Accept
//                       </button>
//                     )}

//                     {req.status === "IN_PROCESS" && (
//                       <button
//                         onClick={(e) => completeRequest(req.id, e)}
//                         className="bg-green-500 text-black px-3 py-1 rounded"
//                       >
//                         Complete
//                       </button>
                    

                    
//                     )}

//                   </div>
//                 )} */}
//                                 {role === "NGO" && (
//                   <div className="mt-4 flex gap-3">

//                     {req.status === "OPEN" && (
//                       <button
//                         onClick={(e) => acceptRequest(req.id, e)}
//                         className="bg-yellow-500 text-black px-3 py-1 rounded"
//                       >
//                         Accept
//                       </button>
//                     )}

//                     {req.status === "IN_PROCESS" && (
//                       <>
//                         <button
//                           onClick={(e) => completeRequest(req.id, e)}
//                           className="bg-green-500 text-black px-3 py-1 rounded"
//                         >
//                           Complete
//                         </button>

//                         {/* ✅ CHAT BUTTON */}
//                         <button
//                           onClick={(e) => {
//                             e.stopPropagation();
//                             navigate(`/chat/${req.id}`);
//                           }}
//                           className="bg-blue-500 text-white px-3 py-1 rounded"
//                         >
//                           Chat
//                         </button>
//                       </>
//                     )}

//                   </div>
//                 )}

//               </div>

//             ))}

//           </div>

//         )}

//       </div>

//       {/* CREATE REQUEST MODAL */}

//       {showModal && (

//         <div className="fixed inset-0 flex items-center justify-center bg-black/70 z-50">

//           <div className="bg-white text-black p-8 rounded-2xl w-96 shadow-2xl">

//             <h2 className="text-xl font-bold mb-4">
//               Create Request
//             </h2>

//             <input
//               name="title"
//               value={formData.title}
//               onChange={handleChange}
//               placeholder="Title"
//               className="w-full mb-3 p-2 border rounded"
//             />

//             <textarea
//               name="description"
//               value={formData.description}
//               onChange={handleChange}
//               placeholder="Description"
//               className="w-full mb-3 p-2 border rounded"
//             />

//             <select
//               name="category"
//               value={formData.category}
//               onChange={handleChange}
//               className="w-full mb-3 p-2 border rounded"
//             >
//               <option value="">Select Category</option>
//               <option value="FOOD">Food</option>
//               <option value="MEDICINE">Medicine</option>
//               <option value="CLOTHES">Clothes</option>
//               <option value="OTHER">Other</option>
//             </select>

//             <input
//               name="quantity"
//               value={formData.quantity}
//               onChange={handleChange}
//               placeholder="Quantity"
//               className="w-full mb-3 p-2 border rounded"
//             />

//             <input
//               name="address"
//               value={formData.address}
//               onChange={handleChange}
//               placeholder="Address"
//               className="w-full mb-3 p-2 border rounded"
//             />

//             <input
//               name="contact"
//               value={formData.contact}
//               onChange={handleChange}
//               placeholder="Contact"
//               className="w-full mb-4 p-2 border rounded"
//             />

//             <div className="flex justify-end gap-3">

//               <button
//                 onClick={() => setShowModal(false)}
//                 className="px-4 py-2 bg-gray-300 rounded"
//               >
//                 Cancel
//               </button>

//               <button
//                 onClick={handleSubmit}
//                 className="px-4 py-2 bg-black text-white rounded"
//               >
//                 Submit
//               </button>

//             </div>

//           </div>

//         </div>

//       )}

//     </div>
//   );
// };

// export default RequestsDashboard;





















import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import { Building2, User } from "lucide-react";
import { useRef } from "react";
import { io } from "socket.io-client";

const RequestsDashboard = () => {
  const navigate = useNavigate();
  const role = localStorage.getItem("role"); // NGO or ORPHANAGE
  const socketRef = useRef(null);
    useEffect(() => {
      socketRef.current = io("http://localhost:5001");

      return () => {
        socketRef.current.disconnect();
      };
    }, []);

  const [requests, setRequests] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    quantity: "",
    address: "",
    contact: "",
  });

  /* ---------------- FETCH REQUESTS ---------------- */
  const fetchRequests = async () => {
    try {
      const endpoint =
        role === "ORPHANAGE"
          ? "http://localhost:5001/api/requests/my-requests"
          : "http://localhost:5001/api/requests";

      const res = await fetch(endpoint, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      const data = await res.json();
      setRequests(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  /* ---------------- FORM HANDLING ---------------- */
  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    try {
      const res = await fetch("http://localhost:5001/api/requests", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setShowModal(false);
        setFormData({ title: "", description: "", category: "", quantity: "", address: "", contact: "" });
        fetchRequests();
      }
    } catch (err) {
      console.error("Create request error:", err);
    }
  };

  /* ---------------- NGO ACTIONS ---------------- */
  const acceptRequest = async (id, e) => {
    e.stopPropagation();
    try {
      await fetch(`http://localhost:5001/api/requests/${id}/accept`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      fetchRequests();
    } catch (err) {
      console.error("Accept error:", err);
    }
  };

  const completeRequest = async (id, e) => {
    e.stopPropagation();
    try {
      await fetch(`http://localhost:5001/api/requests/${id}/complete`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      fetchRequests();
    } catch (err) {
      console.error("Complete error:", err);
    }
  };

  const findDelivery = (req, e) => {
  e.stopPropagation();

  socketRef.current.emit("broadcastDeliveryRequest", {
    orderId: req.id,
    ngoLocation: req.address,
    orphanageLocation: req.address,
    title: req.title,
  });

  // optional UI update
  console.log("Delivery request sent");
  };  

  return (
    <div
      className="min-h-screen bg-cover bg-center relative"
      style={{
        backgroundImage:
          "url('https://i.pinimg.com/1200x/37/7d/4e/377d4ee0cee122b23349979b7e053249.jpg')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>

      <Navbar />

      <div className="relative px-10 py-24 text-white">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-bold tracking-wide">
              {role === "ORPHANAGE" ? "Orphanage Request Manager" : "NGO Support Dashboard"}
            </h1>
            <p className="text-gray-300 text-sm mt-1">
              {role === "ORPHANAGE"
                ? "Create and track help requests for your orphanage"
                : "Browse and support requests submitted by orphanages"}
            </p>
          </div>

          {role === "ORPHANAGE" && (
            <button
              onClick={() => setShowModal(true)}
              className="bg-white text-gray-900 px-6 py-2 rounded-full shadow-lg hover:scale-105 transition"
            >
              + Create Request
            </button>
          )}
        </div>

        {/* INFO PANEL */}
        <div className="mb-8 p-4 bg-white/10 border border-white/20 rounded-xl">
          <p className="text-gray-300 text-sm">
            {role === "ORPHANAGE"
              ? "Submit requests for food, medicine, clothes or other support. NGOs will review your requests and provide assistance."
              : "Explore requests submitted by orphanages and help them by accepting, completing, or chatting."}
          </p>
        </div>

        {/* REQUEST CARDS */}
        {requests.length === 0 ? (
          <div className="text-center text-gray-300 mt-20">No requests available.</div>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            {requests.map((req) => (
              <div
                key={req.id}
                onClick={() => navigate(`/requests/${req.id}`)}
                className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-xl hover:scale-105 transition cursor-pointer"
              >
                <h2 className="text-xl font-semibold mb-2">{req.title}</h2>

                <div className="text-xs text-gray-400 mb-3 space-y-1">
                  <div className="flex items-center gap-2">
                    <Building2 size={14} className="text-gray-300" />
                    <span>{req.user?.organizationName}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <User size={14} className="text-gray-300" />
                    <span>{req.user?.contactPerson}</span>
                  </div>
                </div>

                <p className="text-gray-300 text-sm mb-4">{req.description}</p>

                <div className="flex justify-between text-sm mb-4">
                  <span>{req.category}</span>
                  <span>{req.quantity}</span>
                </div>

                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    req.status === "OPEN"
                      ? "bg-green-500/30 text-green-300"
                      : req.status === "IN_PROCESS"
                      ? "bg-yellow-500/30 text-yellow-300"
                      : "bg-blue-500/30 text-blue-300"
                  }`}
                >
                  {req.status}
                </span>

                <div className="mt-3 text-xs text-gray-300">
                  {role === "ORPHANAGE"
                    ? "Track the progress of this request."
                    : ""}
                </div>

                {/* ACTION BUTTONS */}
                <div className="mt-4 flex gap-3">
                  {/* NGO ACCEPT/COMPLETE */}
                  {role === "NGO" && req.status === "OPEN" && (
                    <button
                      onClick={(e) => acceptRequest(req.id, e)}
                      className="bg-yellow-500 text-black px-3 py-1 rounded"
                    >
                      Accept
                    </button>
                  )}

                  {role === "NGO" && req.status === "IN_PROCESS" && (
                    <>
                      <button
                        onClick={(e) => completeRequest(req.id, e)}
                        className="bg-blue-500/30 text-blue-300 px-3 py-1 rounded"
                      >
                        Complete
                      </button>
                      <button
                        onClick={(e) => findDelivery(req, e)}
                        className="bg-blue-500/30 text-blue-300 px-3 py-1 rounded"
                      >
                        Find Delivery Partner
                      </button>
                    </>
                  )}

                  {/* CHAT BUTTON FOR BOTH */}
                  {req.status === "IN_PROCESS" && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/chat/${req.id}`);
                      }}
                      className="bg-blue-500/30 text-blue-300 px-3 py-1 rounded"
                    >
                      Chat
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* CREATE REQUEST MODAL */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/70 z-50">
          <div className="bg-white text-black p-8 rounded-2xl w-96 shadow-2xl">
            <h2 className="text-xl font-bold mb-4">Create Request</h2>

            <input
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Title"
              className="w-full mb-3 p-2 border rounded"
            />
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Description"
              className="w-full mb-3 p-2 border rounded"
            />
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full mb-3 p-2 border rounded"
            >
              <option value="">Select Category</option>
              <option value="FOOD">Food</option>
              <option value="MEDICINE">Medicine</option>
              <option value="CLOTHES">Clothes</option>
              <option value="OTHER">Other</option>
            </select>
            <input
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              placeholder="Quantity"
              className="w-full mb-3 p-2 border rounded"
            />
            <input
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Address"
              className="w-full mb-3 p-2 border rounded"
            />
            <input
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              placeholder="Contact"
              className="w-full mb-4 p-2 border rounded"
            />

            <div className="flex justify-end gap-3">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 bg-gray-300 rounded">
                Cancel
              </button>
              <button onClick={handleSubmit} className="px-4 py-2 bg-black text-white rounded">
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RequestsDashboard;

