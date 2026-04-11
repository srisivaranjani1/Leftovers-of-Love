// import React from "react";
// import { BrowserRouter, Routes, Route } from "react-router-dom";

// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";


// import Home from "./pages/Home";
// import Register from "./pages/Register";
// import NGOForm from "./pages/NGOForm";
// import OrphanageForm from "./pages/OrphanageForm";

// export default function App() {
//   return (
//     <BrowserRouter>
//       <div className="min-h-screen flex flex-col bg-gray-50">
        
//         {/* Navbar */}
//         <Navbar />

//         {/* Main Content */}
//         <main className="flex-1">
//           <Routes>

//             {/* Home / Landing Page */}
//             <Route path="/" element={<Home />} />

//             {/* Register Page */}
//             <Route path="/register" element={<Register />} />

//             {/* NGO Form */}
//             <Route path="/register/ngo" element={<NGOForm />} />

//             {/* Orphanage Form */}
//             <Route path="/register/orphanage" element={<OrphanageForm />} />

//           </Routes>
//         </main>

//         {/* Footer */}
//         <Footer />
//       </div>
//     </BrowserRouter>
//   );
// }


import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Pages
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import About from "./pages/About"; 
import Profile from "./pages/Profile";
import RequestDashboard from "./pages/RequestsDashboard";
import RequestDetails from "./pages/RequestDetails";
import Notifications from "./pages/Notifications";
import Chat from "./pages/Chat";
import DeliveryLogin from "./pages/DeliveryLogin";
import DeliveryRegister from "./pages/DeliveryRegister";
import DeliveryDashboard from "./pages/DeliveryDashboard";


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Landing page */}
        <Route path="/" element={<LandingPage />} />

        {/* About page */}
        <Route path="/about" element={<About />} />

        {/* Login page */}
        <Route path="/login" element={<Login />} />

        {/* Registration page */}
        <Route path="/register" element={<Register />} />

        <Route path="/profile" element={<Profile />} />
        
        <Route path="/requests" element={<RequestDashboard />} /> 

        <Route path="/requests/:id" element={<RequestDetails />} />

        <Route path="/notifications" element={<Notifications />} />
       
        <Route path="/chat/:id" element={<Chat />} />

        <Route path="/delivery-login" element={<DeliveryLogin />} />
        <Route path="/delivery-register" element={<DeliveryRegister />} />

        <Route path="/delivery-dashboard" element={<DeliveryDashboard />} />

      
      </Routes>
    </BrowserRouter>
  );
}
