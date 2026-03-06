// import React from "react";
// import Navbar from "../components/Navbar";

// export default function About() {
//   return (
//     <div className="min-h-screen bg-white">
//       {/* Navbar */}
//       <Navbar />

//       {/* Content */}
//       <div className="pt-32 px-6">
//         <div className="max-w-4xl mx-auto text-center">
          
//           {/* Title */}
//           <h1 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-4">
//             About Leftovers of Love
//           </h1>

//           {/* Motto */}
//           <p className="text-lg text-gray-600 italic mb-10">
//             “What is left over for some can be life-changing for others.”
//           </p>

//           {/* Section 1 */}
//           <div className="mb-12">
//             <h2 className="text-xl font-medium text-gray-800 mb-3">
//               Why We Started
//             </h2>
//             <p className="text-gray-600 leading-relaxed">
//               Every day, usable resources such as food, clothes, time, and skills
//               go unused, while orphanages and NGOs struggle to meet basic needs.
//               The gap is not the lack of help — it is the lack of connection.
//             </p>
//           </div>

//           {/* Section 2 */}
//           <div className="mb-12">
//             <h2 className="text-xl font-medium text-gray-800 mb-3">
//               Our Mission
//             </h2>
//             <p className="text-gray-600 leading-relaxed">
//               Leftovers of Love exists to bridge this gap. We provide a simple,
//               transparent platform where NGOs and orphanages can express their
//               real needs and where people who care can respond meaningfully.
//             </p>
//           </div>

//           {/* Section 3 */}
//           <div>
//             <h2 className="text-xl font-medium text-gray-800 mb-3">
//               What We Believe
//             </h2>
//             <p className="text-gray-600 leading-relaxed">
//               Small contributions, when delivered at the right time, can create
//               powerful impact. By enabling collaboration and trust, we believe
//               no genuine need should go unnoticed.
//             </p>
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// }



import React from "react";
import Navbar from "../components/Navbar";

export default function About() {
  return (
    <div
      className="min-h-screen bg-cover bg-center relative"
      style={{
        backgroundImage:
          "url('https://i.pinimg.com/736x/3b/63/6e/3b636e4f77a776e3ff9e83dd5b2a5df7.jpg')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>

      <Navbar />

      {/* Main Container */}
      <div className="relative flex items-center justify-center min-h-screen px-6 py-24">
        
        <div className="w-full max-w-4xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-3xl p-12 text-white">
          
          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-semibold text-center mb-6 tracking-wide">
            About Leftovers of Love
          </h1>

          {/* Motto */}
          <p className="text-lg text-gray-200 italic text-center mb-12">
            “What is left over for some can be life-changing for others.”
          </p>

          {/* Section 1 */}
          <div className="mb-10">
            <h2 className="text-xl font-medium mb-3">
              Why We Started
            </h2>
            <p className="text-gray-200 leading-relaxed">
              Every day, usable resources such as food, clothes, time, and skills
              go unused, while orphanages and NGOs struggle to meet basic needs.
              The gap is not the lack of help — it is the lack of connection.
            </p>
          </div>

          {/* Section 2 */}
          <div className="mb-10">
            <h2 className="text-xl font-medium mb-3">
              Our Mission
            </h2>
            <p className="text-gray-200 leading-relaxed">
              Leftovers of Love exists to bridge this gap. We provide a simple,
              transparent platform where NGOs and orphanages can express their
              real needs and where people who care can respond meaningfully.
            </p>
          </div>

          {/* Section 3 */}
          <div>
            <h2 className="text-xl font-medium mb-3">
              What We Believe
            </h2>
            <p className="text-gray-200 leading-relaxed">
              Small contributions, when delivered at the right time, can create
              powerful impact. By enabling collaboration and trust, we believe
              no genuine need should go unnoticed.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}