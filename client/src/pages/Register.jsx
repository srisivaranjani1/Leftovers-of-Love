import React, { useState } from "react";
import Navbar from "../components/Navbar";

export default function Register() {
  const [role, setRole] = useState(null);
  const [formData, setFormData] = useState({
    organization: "",
    contactName: "",
    email: "",
    phone: "",
    username: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!role) {
      setError("Please select a role");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("http://localhost:5001/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          role,
          organizationName: formData.organization,
          contactPerson: formData.contactName,
          email: formData.email,
          phone: formData.phone,
          username: formData.username,
          password: formData.password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Registration failed");
        setLoading(false);
        return;
      }

      alert("Registered successfully!");
      setLoading(false);
      window.location.href = "/login";
    } catch (err) {
      console.error(err);
      setError("Something went wrong");
      setLoading(false);
    }
  };

  return (
  <div
    className="min-h-screen bg-cover bg-center relative"
    style={{
      backgroundImage:
        "url('https://images.pexels.com/photos/14325742/pexels-photo-14325742.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')",
    }}
  >
    {/* Dark Overlay */}
    <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"></div>

    <Navbar />

    <div className="relative flex items-center justify-center min-h-screen px-6 py-16">
      <div className="w-full max-w-xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-3xl p-10 text-white">

        <h1 className="text-3xl font-semibold text-center mb-6">
          Create an Account
        </h1>

        {!role && (
          <div className="flex gap-4">
            <button
              onClick={() => setRole("NGO")}
              className="flex-1 bg-white/20 border border-white/30 py-3 rounded-xl hover:bg-white/30 transition"
            >
              Register as NGO
            </button>
            <button
              onClick={() => setRole("ORPHANAGE")}
              className="flex-1 bg-white/20 border border-white/30 py-3 rounded-xl hover:bg-white/30 transition"
            >
              Register as Orphanage
            </button>
          </div>
        )}

        {role && (
          <form className="space-y-4 mt-6" onSubmit={handleSubmit}>
            {error && <p className="text-red-300">{error}</p>}

            <input name="organization" placeholder="Organization Name"
              value={formData.organization}
              onChange={handleChange}
              className="w-full bg-white/20 border border-white/30 px-4 py-2 rounded-lg" />

            <input name="contactName" placeholder="Contact Person"
              value={formData.contactName}
              onChange={handleChange}
              className="w-full bg-white/20 border border-white/30 px-4 py-2 rounded-lg" />

            <input type="email" name="email" placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full bg-white/20 border border-white/30 px-4 py-2 rounded-lg" />

            <input name="phone" placeholder="Phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full bg-white/20 border border-white/30 px-4 py-2 rounded-lg" />

            <input name="username" placeholder="Username"
              value={formData.username}
              onChange={handleChange}
              className="w-full bg-white/20 border border-white/30 px-4 py-2 rounded-lg" />

            <input type="password" name="password" placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full bg-white/20 border border-white/30 px-4 py-2 rounded-lg" />

            <input type="password" name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="w-full bg-white/20 border border-white/30 px-4 py-2 rounded-lg" />

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setRole(null)}
                className="flex-1 bg-white/20 border border-white/30 py-2 rounded-lg"
              >
                Back
              </button>

              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-white text-gray-900 py-2 rounded-lg font-medium hover:scale-105 transition"
              >
                {loading ? "Registering..." : "Register"}
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  </div>
);

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <Navbar />

//       <div className="pt-32 px-6">
//         <div className="max-w-xl mx-auto bg-white shadow-lg rounded-2xl p-8">
//           <h1 className="text-2xl font-semibold text-gray-900 text-center mb-2">
//             Create an Account
//           </h1>

//           {!role && (
//             <div className="flex gap-4">
//               <button
//                 onClick={() => setRole("NGO")}
//                 className="flex-1 border py-3 rounded-xl"
//               >
//                 Register as NGO
//               </button>
//               <button
//                 onClick={() => setRole("ORPHANAGE")}
//                 className="flex-1 border py-3 rounded-xl"
//               >
//                 Register as Orphanage
//               </button>
//             </div>
//           )}

//           {role && (
//             <form className="space-y-4" onSubmit={handleSubmit}>
//               {error && <p className="text-red-500">{error}</p>}

//               <input name="organization" placeholder="Organization Name"
//                 value={formData.organization}
//                 onChange={handleChange}
//                 className="w-full border px-4 py-2 rounded-lg" />

//               <input name="contactName" placeholder="Contact Person"
//                 value={formData.contactName}
//                 onChange={handleChange}
//                 className="w-full border px-4 py-2 rounded-lg" />

//               <input type="email" name="email" placeholder="Email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 className="w-full border px-4 py-2 rounded-lg" />

//               <input name="phone" placeholder="Phone"
//                 value={formData.phone}
//                 onChange={handleChange}
//                 className="w-full border px-4 py-2 rounded-lg" />

//               <input name="username" placeholder="Username"
//                 value={formData.username}
//                 onChange={handleChange}
//                 className="w-full border px-4 py-2 rounded-lg" />

//               <input type="password" name="password" placeholder="Password"
//                 value={formData.password}
//                 onChange={handleChange}
//                 className="w-full border px-4 py-2 rounded-lg" />

//               <input type="password" name="confirmPassword"
//                 placeholder="Confirm Password"
//                 value={formData.confirmPassword}
//                 onChange={handleChange}
//                 className="w-full border px-4 py-2 rounded-lg" />

//               <div className="flex gap-3">
//                 <button type="button" onClick={() => setRole(null)}
//                   className="flex-1 border py-2 rounded-lg">
//                   Back
//                 </button>

//                 <button type="submit" disabled={loading}
//                   className="flex-1 bg-black text-white py-2 rounded-lg">
//                   {loading ? "Registering..." : "Register"}
//                 </button>
//               </div>
//             </form>
//           )}
//         </div>
//       </div>
//     </div>
//   );
}