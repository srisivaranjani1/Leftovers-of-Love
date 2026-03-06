import React, { useState } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";


export default function Login() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({ usernameOrEmail: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);
      const res = await fetch("http://localhost:5001/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Login failed");
        setLoading(false);
        return;
      }

      // Save JWT in localStorage
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.user.role);
      localStorage.setItem("user", JSON.stringify(data.user));

      //alert("Login successful!");
      navigate("/requests");
      // setLoading(false);
      // window.location.href = "/"; // redirect to home/landing page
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

    <div className="relative flex items-center justify-center min-h-screen px-6">
      <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-3xl p-10 text-white">

        <h1 className="text-3xl font-semibold text-center mb-2">
          Welcome Back
        </h1>

        <p className="text-gray-200 text-center mb-8">
          Login to continue to Leftovers of Love
        </p>

        {error && (
          <p className="text-red-300 text-sm text-center mb-4">{error}</p>
        )}

        <form className="space-y-4" onSubmit={handleSubmit}>
          <input
            type="text"
            name="usernameOrEmail"
            placeholder="Username or Email"
            value={formData.usernameOrEmail}
            onChange={handleChange}
            className="w-full bg-white/20 border border-white/30 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-white"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full bg-white/20 border border-white/30 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-white"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-white text-gray-900 py-2.5 rounded-full font-medium hover:scale-105 transition-all duration-300"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="text-center mt-6 text-sm text-gray-200">
          Don’t have an account?{" "}
          <a href="/register" className="underline">
            Register
          </a>
        </div>

      </div>
    </div>
  </div>
);

  // return (
  //   <div className="min-h-screen bg-gray-50">
  //     <Navbar />
  //     <div className="pt-32 px-6">
  //       <div className="max-w-md mx-auto bg-white shadow-lg rounded-2xl p-8">
  //         <h1 className="text-2xl font-semibold text-gray-900 text-center mb-2">
  //           Welcome Back
  //         </h1>
  //         <p className="text-gray-600 text-center mb-6">
  //           Login to continue to Leftovers of Love
  //         </p>

  //         {error && <p className="text-red-500 text-sm text-center mb-2">{error}</p>}

  //         <form className="space-y-4" onSubmit={handleSubmit}>
  //           <input
  //             type="text"
  //             name="usernameOrEmail"
  //             placeholder="Username or Email"
  //             value={formData.usernameOrEmail}
  //             onChange={handleChange}
  //             className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-gray-800 outline-none"
  //           />
  //           <input
  //             type="password"
  //             name="password"
  //             placeholder="Password"
  //             value={formData.password}
  //             onChange={handleChange}
  //             className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-gray-800 outline-none"
  //           />
  //           <button
  //             type="submit"
  //             disabled={loading}
  //             className="w-full bg-gray-900 text-white py-2.5 rounded-lg hover:bg-black"
  //           >
  //             {loading ? "Logging in..." : "Login"}
  //           </button>
  //         </form>

  //         <div className="text-center mt-6 text-sm text-gray-600">
  //           Don’t have an account?{" "}
  //           <a href="/register" className="text-gray-900 hover:underline">
  //             Register
  //           </a>
  //         </div>
  //       </div>
  //     </div>
  //   </div>
  // );
}
