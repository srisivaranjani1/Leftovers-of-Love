// // socket/socket.js
// import { Server } from "socket.io";

// export const initSocket = (server, prisma) => {
//   const io = new Server(server, {
//     cors: {
//       origin: "http://localhost:5173",
//       methods: ["GET", "POST", "PUT", "DELETE"],
//     },
//   });

//   io.on("connection", (socket) => {
//     console.log("🔌 User connected:", socket.id);

//     /* ================= CHAT SYSTEM ================= */
//     socket.on("joinRoom", (requestId) => {
//       socket.join(requestId.toString());
//     });

//     socket.on("sendMessage", async (data) => {
//       try {
//         const { content, requestId, senderId, fileUrl } = data;

//         const message = await prisma.message.create({
//           data: {
//             content,
//             fileUrl,
//             requestId: parseInt(requestId),
//             senderId: parseInt(senderId),
//           },
//         });

//         io.to(requestId.toString()).emit("receiveMessage", message);
//       } catch (err) {
//         console.error("Message error:", err);
//       }
//     });

//     socket.on("markSeen", async ({ requestId, userId }) => {
//       try {
//         await prisma.message.updateMany({
//           where: {
//             requestId: parseInt(requestId),
//             senderId: { not: parseInt(userId) },
//           },
//           data: { seen: true },
//         });

//         io.to(requestId.toString()).emit("messagesSeen", { userId });
//       } catch (err) {
//         console.error("Seen error:", err);
//       }
//     });

//     /* ================= DELIVERY SYSTEM ================= */

//     socket.on("joinDeliveryRoom", (deliveryId) => {
//       socket.join(`delivery_${deliveryId}`);
//     });

//     socket.on("broadcastDeliveryRequest", (data) => {
//       io.emit("newDeliveryRequest", data);
//     });

//     socket.on("acceptDelivery", (data) => {
//       const { orderId, deliveryId, ngoId } = data;

//       io.to(ngoId.toString()).emit("deliveryAssigned", {
//         orderId,
//         deliveryId,
//       });

//       io.to(`delivery_${deliveryId}`).emit("assignmentConfirmed", {
//         orderId,
//       });
//     });

//     socket.on("updateDeliveryStatus", (data) => {
//       const { orderId, status } = data;

//       io.emit("deliveryStatusUpdate", {
//         orderId,
//         status,
//       });
//     });

//     /* ================= DISCONNECT ================= */
//     socket.on("disconnect", () => {
//       console.log("❌ User disconnected:", socket.id);
//     });
//   });

//   return io;
// };



















import { Server } from "socket.io";

export const initSocket = (server, prisma) => {
  const io = new Server(server, {
    cors: {
      origin: "http://localhost:5173",
      methods: ["GET", "POST", "PUT", "DELETE"],
    },
  });

  io.on("connection", (socket) => {
    console.log("🔌 Connected:", socket.id);

    /* ================= CHAT ================= */
    socket.on("joinRoom", (requestId) => {
      socket.join(requestId.toString());
    });

    socket.on("sendMessage", async (data) => {
      const { content, requestId, senderId, fileUrl } = data;

      const message = await prisma.message.create({
        data: {
          content,
          fileUrl,
          requestId: Number(requestId),
          senderId: Number(senderId),
        },
      });

      io.to(requestId.toString()).emit("receiveMessage", message);
    });

    socket.on("markSeen", async ({ requestId, userId }) => {
      await prisma.message.updateMany({
        where: {
          requestId: Number(requestId),
          senderId: { not: Number(userId) },
        },
        data: { seen: true },
      });

      io.to(requestId.toString()).emit("messagesSeen", { userId });
    });

    /* ================= DELIVERY SYSTEM ================= */

    socket.on("joinDeliveryRoom", (deliveryId) => {
      socket.join(`delivery_${deliveryId}`);
    });

    // NGO sends request → broadcast to all delivery partners
    socket.on("broadcastDeliveryRequest", (data) => {
      io.emit("newDeliveryRequest", data);
    });

    // delivery accepts
    socket.on("acceptDelivery", ({ orderId, deliveryId, ngoId }) => {
      if (ngoId) {
        io.to(ngoId.toString()).emit("deliveryAssigned", {
          orderId,
          deliveryId,
        });
      }

      io.to(`delivery_${deliveryId}`).emit("assignmentConfirmed", {
        orderId,
      });
    });

    // live tracking
    socket.on("updateDeliveryStatus", (data) => {
      io.emit("deliveryStatusUpdate", data);
    });

    socket.on("disconnect", () => {
      console.log("❌ Disconnected:", socket.id);
    });
  });

  return io;
};