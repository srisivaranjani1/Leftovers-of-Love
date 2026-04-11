// import React, { useEffect, useState, useRef } from "react";
// import { useParams } from "react-router-dom";
// import { io } from "socket.io-client";
// import Navbar from "../components/Navbar";

// const Chat = () => {
//   const { id } = useParams(); // requestId
//   const role = localStorage.getItem("role");
//   const userIdStr = localStorage.getItem("userId");
//   const userId = userIdStr ? parseInt(userIdStr) : null;

//   console.log("userId in localStorage:", userId);

//   const [messages, setMessages] = useState([]);
//   const [newMessage, setNewMessage] = useState("");
//   const socketRef = useRef(null);

//   // ================= SOCKET CONNECTION =================
//   useEffect(() => {
//     if (!userId) {
//       console.error("❌ No userId found. User may not be logged in.");
//       return;
//     }

//     socketRef.current = io("http://localhost:5001", {
//       transports: ["polling", "websocket"],
//       auth: { token: localStorage.getItem("token") },
//     });

//     socketRef.current.on("connect", () =>
//       console.log("✅ Socket connected!", socketRef.current.id)
//     );
//     socketRef.current.on("connect_error", (err) =>
//       console.error("❌ Socket connect error:", err)
//     );
//     socketRef.current.on("disconnect", (reason) =>
//       console.log("⚠️ Socket disconnected:", reason)
//     );

//     // Join room for this request
//     socketRef.current.emit("joinRoom", id);

//     // Listen for messages
//     // 
    
//     socketRef.current.on("receiveMessage", (msg) => {
//     setMessages((prev) => {
//         const exists = prev.some(
//         (m) =>
//             m.content === msg.content &&
//             m.senderId === msg.senderId &&
//             m.requestId === msg.requestId
//         );
//         return exists ? prev : [...prev, msg];
//     });
//     });

//     return () => socketRef.current.disconnect();
//   }, [id, userId]);

//   // ================= FETCH EXISTING MESSAGES =================
//   useEffect(() => {
//     if (!userId) return;

//     const fetchMessages = async () => {
//       try {
//         const res = await fetch(
//           `http://localhost:5001/api/requests/${id}/messages`,
//           {
//             headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
//           }
//         );
//         const data = await res.json();
//         setMessages(data);
//       } catch (err) {
//         console.error("Fetch messages error:", err);
//       }
//     };
//     fetchMessages();
//   }, [id, userId]);

//   // ================= SEND MESSAGE =================
//   const handleSend = () => {
//     console.log("Send clicked", { newMessage, userId, socket: socketRef.current?.connected });

//     if (!newMessage.trim() || !socketRef.current?.connected || !userId) return;

//     const messageData = {
//       content: newMessage,
//       requestId: parseInt(id),
//       senderId: userId,
//       senderRole: role,
//     };

//     socketRef.current.emit("sendMessage", messageData);

//     // Optimistic update
//     //temsetMessages((prev) => [...prev, { ...messageData, id: `temp-${Date.now()}` }]);
//     setNewMessage("");
//   };

//   return (
//     <div className="min-h-screen bg-gray-900 text-white">
//       <Navbar />
//       <div className="max-w-3xl mx-auto p-6 flex flex-col h-[80vh]">
//         <h1 className="text-2xl font-bold mb-4">Chat Room</h1>

//         <div className="flex-1 overflow-y-auto mb-4 space-y-2">
//           {messages.length === 0 && <div className="text-gray-400">No messages yet.</div>}
//           {messages.map((msg) => (
//             <div
//               key={msg.id || `${msg.content}-${Math.random()}`}
//               className={`p-2 rounded max-w-[80%] ${
//                 msg.senderId === userId ? "bg-blue-600 self-end" : "bg-gray-700 self-start"
//               }`}
//             >
//               <p className="text-sm">{msg.content}</p>
//               <span className="text-xs text-gray-300">{msg.senderRole || "NGO/Orphanage"}</span>
//             </div>
//           ))}
//         </div>

//         <div className="flex gap-2">
//           <input
//             value={newMessage}
//             onChange={(e) => setNewMessage(e.target.value)}
//             placeholder="Type a message..."
//             className="flex-1 p-2 rounded bg-gray-800 text-white"
//           />
//           <button
//             onClick={handleSend}
//             className="px-4 py-2 bg-blue-500 rounded hover:bg-blue-600"
//           >
//             Send
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Chat;





// import React, { useEffect, useState, useRef } from "react";
// import { useParams } from "react-router-dom";
// import { io } from "socket.io-client";
// import Navbar from "../components/Navbar";

// const Chat = () => {
//   const { id } = useParams(); // requestId
//   const role = localStorage.getItem("role");
//   const userIdStr = localStorage.getItem("userId");
//   const userId = userIdStr ? parseInt(userIdStr) : null;

//   console.log("userId in localStorage:", userId);

//   const [messages, setMessages] = useState([]);
//   const [newMessage, setNewMessage] = useState("");
//   const [file, setFile] = useState(null);

//   const socketRef = useRef(null);

//   // ================= SOCKET CONNECTION =================
//   useEffect(() => {
//     if (!userId) {
//       console.error("❌ No userId found. User may not be logged in.");
//       return;
//     }

//     socketRef.current = io("http://localhost:5001", {
//       transports: ["polling", "websocket"],
//       auth: { token: localStorage.getItem("token") },
//     });

//     socketRef.current.on("connect", () =>
//       console.log("✅ Socket connected!", socketRef.current.id)
//     );

//     socketRef.current.on("receiveMessage", (msg) => {
//       setMessages((prev) => {
//         const exists = prev.some(
//           (m) =>
//             m.content === msg.content &&
//             m.senderId === msg.senderId &&
//             m.requestId === msg.requestId
//         );
//         return exists ? prev : [...prev, msg];
//       });
//     });

//     socketRef.current.emit("joinRoom", id);

//     return () => socketRef.current.disconnect();
//   }, [id, userId]);

//   // ================= FETCH OLD MESSAGES =================
//   useEffect(() => {
//     if (!userId) return;

//     const fetchMessages = async () => {
//       try {
//         const res = await fetch(
//           `http://localhost:5001/api/requests/${id}/messages`,
//           {
//             headers: {
//               Authorization: `Bearer ${localStorage.getItem("token")}`,
//             },
//           }
//         );
//         const data = await res.json();
//         setMessages(data);
//       } catch (err) {
//         console.error("Fetch messages error:", err);
//       }
//     };

//     fetchMessages();
//   }, [id, userId]);

//   // ================= SEND MESSAGE =================
//   const handleSend = async () => {
//     console.log("Send clicked", {
//       newMessage,
//       userId,
//       socket: socketRef.current?.connected,
//     });

//     if ((!newMessage.trim() && !file) || !socketRef.current?.connected || !userId)
//       return;

//     let fileUrl = null;

//     // Upload file if exists
//     if (file) {
//       const formData = new FormData();
//       formData.append("file", file);

//       try {
//         const res = await fetch("http://localhost:5001/api/upload", {
//           method: "POST",
//           body: formData,
//         });

//         const data = await res.json();
//         fileUrl = data.url;
//       } catch (err) {
//         console.error("File upload error:", err);
//       }
//     }

//     const messageData = {
//       content: newMessage,
//       fileUrl,
//       requestId: parseInt(id),
//       senderId: userId,
//       senderRole: role,
//     };

//     socketRef.current.emit("sendMessage", messageData);

//     setNewMessage("");
//     setFile(null);
//   };

//   return (
//     <div className="min-h-screen bg-gray-900 text-white">
//       <Navbar />

//       <div className="max-w-3xl mx-auto p-6 flex flex-col h-[80vh]">
//         <h1 className="text-2xl font-bold mb-4">Chat Room</h1>

//         {/* ================= MESSAGES ================= */}
//         <div className="flex-1 overflow-y-auto mb-4 space-y-2">
//           {messages.length === 0 && (
//             <div className="text-gray-400">No messages yet.</div>
//           )}

//           {messages.map((msg) => (
//             <div
//               key={msg.id}
//               className={`flex ${
//                 Number(msg.senderId) === Number(userId)
//                   ? "justify-end"
//                   : "justify-start"
//               }`}
//             >
//               <div
//                 className={`p-3 rounded-lg max-w-[70%] ${
//                   Number(msg.senderId) === Number(userId)
//                     ? "bg-blue-600"
//                     : "bg-gray-700"
//                 }`}
//               >
//                 {/* TEXT */}
//                 {msg.content && <p>{msg.content}</p>}

//                 {/* IMAGE */}
//                 {msg.fileUrl && msg.fileUrl.match(/\.(jpeg|jpg|png|gif)$/) && (
//                   <img
//                     src={msg.fileUrl}
//                     alt="uploaded"
//                     className="mt-2 rounded w-40"
//                   />
//                 )}

//                 {/* FILE */}
//                 {msg.fileUrl && !msg.fileUrl.match(/\.(jpeg|jpg|png|gif)$/) && (
//                   <a
//                     href={msg.fileUrl}
//                     target="_blank"
//                     rel="noreferrer"
//                     className="block mt-2 text-blue-300 underline"
//                   >
//                     📎 View File
//                   </a>
//                 )}

//                 <span className="text-xs text-gray-300">
//                   {msg.senderRole || "User"}
//                 </span>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* ================= INPUT ================= */}
//         <div className="flex flex-col gap-2">
//           <input
//             type="file"
//             onChange={(e) => setFile(e.target.files[0])}
//             className="text-sm"
//           />

//           <div className="flex gap-2">
//             <input
//               value={newMessage}
//               onChange={(e) => setNewMessage(e.target.value)}
//               placeholder="Type a message..."
//               className="flex-1 p-2 rounded bg-gray-800 text-white"
//             />

//             <button
//               onClick={handleSend}
//               className="px-4 py-2 bg-blue-500 rounded hover:bg-blue-600"
//             >
//               Send
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Chat;




import React, { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import { io } from "socket.io-client";
import Navbar from "../components/Navbar";

const Chat = () => {
  const { id } = useParams();
  const role = localStorage.getItem("role");
  const userIdStr = localStorage.getItem("userId");
  const userId = userIdStr ? parseInt(userIdStr) : null;

  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [file, setFile] = useState(null);

  const socketRef = useRef(null);

  // ================= SOCKET =================
  useEffect(() => {
    if (!userId) return;

    socketRef.current = io("http://localhost:5001", {
      transports: ["polling", "websocket"],
      auth: { token: localStorage.getItem("token") },
    });

    socketRef.current.on("connect", () =>
      console.log("✅ Connected:", socketRef.current.id)
    );

    // Receive messages
    socketRef.current.on("receiveMessage", (msg) => {
      setMessages((prev) => {
        const exists = prev.some(
          (m) =>
            m.content === msg.content &&
            m.senderId === msg.senderId &&
            m.requestId === msg.requestId
        );
        return exists ? prev : [...prev, msg];
      });
    });

    // Seen update
    socketRef.current.on("messagesSeen", () => {
      setMessages((prev) =>
        prev.map((msg) =>
          msg.senderId === userId ? { ...msg, seen: true } : msg
        )
      );
    });

    socketRef.current.emit("joinRoom", id);

    // Mark seen when opening
    socketRef.current.emit("markSeen", {
      requestId: id,
      userId,
    });

    return () => socketRef.current.disconnect();
  }, [id, userId]);

  // ================= FETCH =================
  useEffect(() => {
    if (!userId) return;

    const fetchMessages = async () => {
      const res = await fetch(
        `http://localhost:5001/api/requests/${id}/messages`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      const data = await res.json();
      setMessages(data);
    };

    fetchMessages();
  }, [id, userId]);

  // ================= SEND =================
  const handleSend = async () => {
    if ((!newMessage.trim() && !file) || !socketRef.current?.connected)
      return;

    let fileUrl = null;

    if (file) {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("http://localhost:5001/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      fileUrl = data.url;
    }

    const messageData = {
      content: newMessage,
      fileUrl,
      requestId: parseInt(id),
      senderId: userId,
      senderRole: role,
    };

    socketRef.current.emit("sendMessage", messageData);

    setNewMessage("");
    setFile(null);
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <Navbar />

      {/* CHAT AREA */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {messages.length === 0 && (
          <div className="text-gray-500">No messages yet</div>
        )}

        {messages.map((msg) => {
          const isMe = Number(msg.senderId) === Number(userId);

          return (
            <div
              key={msg.id}
              className={`flex ${isMe ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`px-4 py-2 rounded-xl max-w-[70%] ${
                  isMe
                    ? "bg-white text-black"
                    : "bg-gray-800 text-white"
                }`}
              >
                {/* TEXT */}
                {msg.content && <p>{msg.content}</p>}

                {/* IMAGE */}
                {msg.fileUrl?.match(/\.(jpg|jpeg|png|gif)$/) && (
                  <img
                    src={msg.fileUrl}
                    className="mt-2 rounded-lg w-40"
                    alt="img"
                  />
                )}

                {/* FILE */}
                {msg.fileUrl && !msg.fileUrl.match(/\.(jpg|jpeg|png|gif)$/) && (
                  <a
                    href={msg.fileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-400 underline"
                  >
                    📎 Open File
                  </a>
                )}

                {/* ✔✔ Seen */}
                {isMe && (
                  <div className="text-right text-xs mt-1">
                    {msg.seen ? "✔✔ Seen" : "✔ Sent"}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* INPUT BAR */}
      <div className="sticky bottom-0 bg-black border-t border-gray-800 p-3 flex items-center gap-2">

        {/* + BUTTON */}
        <label className="cursor-pointer text-xl px-2">
          ➕
          <input
            type="file"
            hidden
            onChange={(e) => setFile(e.target.files[0])}
          />
        </label>

        {/* INPUT */}
        <input
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 bg-gray-900 p-3 rounded-full outline-none"
        />

        {/* SEND */}
        <button
          onClick={handleSend}
          className="bg-white text-black px-4 py-2 rounded-full"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default Chat;