import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/40 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Brand */}
        <div
          className="text-white text-xl font-semibold tracking-wide cursor-pointer"
          onClick={() => navigate(token ? "/requests" : "/")}
        >
          Leftovers of Love
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8 text-gray-200">
          
          {!token ? (
            <>
              <Link to="/" className="hover:text-white transition">
                Home
              </Link>

              <Link to="/about" className="hover:text-white transition">
                About Us
              </Link>

              <Link to="/login" className="hover:text-white transition">
                Login
              </Link>

              <Link
                to="/register"
                className="border border-gray-300 px-4 py-1.5 rounded-lg hover:bg-white hover:text-black transition"
              >
                Register
              </Link>
            </>
          ) : (
            <>
              <Link to="/requests" className="hover:text-white transition">
                Dashboard
              </Link>

              <Link to="/profile" className="hover:text-white transition">
                Profile
              </Link>

              <button
                onClick={handleLogout}
                className="border border-gray-300 px-4 py-1.5 rounded-lg hover:bg-white hover:text-black transition"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}



// import React from "react";
// import { Link } from "react-router-dom";

// export default function Navbar() {
//   return (
//     <nav className="fixed top-0 left-0 w-full z-50 bg-black/40 backdrop-blur-md">
//       <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
//         {/* Brand */}
//         <div className="text-white text-xl font-semibold tracking-wide">
//           Leftovers of Love
//         </div>

//         {/* Navigation Links */}
//         <div className="hidden md:flex items-center gap-8 text-gray-200">
//           <Link to="/" className="hover:text-white transition">
//             Home
//           </Link>

//           <Link to="/about" className="hover:text-white transition">
//             About Us
//           </Link>

//           <Link to="/login" className="hover:text-white transition">
//             Login
//           </Link>

//           <Link
//             to="/register"
//             className="border border-gray-300 px-4 py-1.5 rounded-lg hover:bg-white hover:text-black transition"
//           >
//             Register
//           </Link>
//         </div>
//       </div>
//     </nav>
//   );
// }
