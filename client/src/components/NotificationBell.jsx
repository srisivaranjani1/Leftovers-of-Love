// import React, { useEffect, useState } from "react";
// import { Link } from "react-router-dom";

// export default function NotificationBell() {
//   const [count, setCount] = useState(0);

//   const fetchUnread = async () => {
//     const res = await fetch(
//       "http://localhost:5001/api/notifications",
//       {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("token")}`
//         }
//       }
//     );

//     const data = await res.json();

//     const unread = data.filter((n) => !n.isRead).length;
//     setCount(unread);
//   };

//   useEffect(() => {
//     fetchUnread();

//     // auto refresh every 10 sec
//     const interval = setInterval(fetchUnread, 10000);
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <Link to="/notifications" className="relative">
//       <span className="text-2xl">🔔</span>

//       {count > 0 && (
//         <span className="absolute -top-1 -right-2 bg-red-600 text-white text-xs px-1.5 rounded-full">
//           {count}
//         </span>
//       )}
//     </Link>
//   );
// }










import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaBell } from "react-icons/fa"; // ✅ import white bell

export default function NotificationBell() {
  const [count, setCount] = useState(0);

  const fetchUnread = async () => {
    const res = await fetch("http://localhost:5001/api/notifications", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });

    const data = await res.json();
    const unread = data.filter((n) => !n.isRead).length;
    setCount(unread);
  };

  useEffect(() => {
    fetchUnread();

    const interval = setInterval(fetchUnread, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Link to="/notifications" className="relative">
      {/* ✅ WHITE BELL ICON */}
      <FaBell className="text-white text-2xl" />

      {count > 0 && (
        <span className="absolute -top-1 -right-2 bg-red-600 text-white text-xs px-1.5 rounded-full">
          {count}
        </span>
      )}
    </Link>
  );
}