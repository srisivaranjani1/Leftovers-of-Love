// import express from "express";
// import {
//   createRequest,
//   getRequests,
//   getMyRequests,
//   getRequestById,
//   acceptRequest,
//   completeRequest
// } from "../controllers/requestController.js";

// import { protect } from "../middleware/authMiddleware.js";

// const router = express.Router();

// /* CREATE REQUEST (Orphanage) */
// router.post("/", protect, createRequest);

// /* ALL REQUESTS (NGO dashboard) */
// router.get("/", protect, getRequests);

// /* ORPHANAGE REQUESTS */
// router.get("/my-requests", protect, getMyRequests);

// /* REQUEST DETAILS */
// router.get("/:id", protect, getRequestById);

// /* NGO ACCEPT REQUEST */
// router.put("/:id/accept", protect, acceptRequest);

// /* NGO COMPLETE REQUEST */
// router.put("/:id/complete", protect, completeRequest);

// router.get("/:id/messages", async (req, res) => {
//   const { id } = req.params;

//   try {
//     const messages = await prisma.message.findMany({
//       where: { requestId: parseInt(id) },
//       orderBy: { createdAt: "asc" },
//     });
//     res.json(messages);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "Failed to fetch messages" });
//   }
// });

// export default router;



import express from "express";
import { PrismaClient } from "@prisma/client";
import {
  createRequest,
  getRequests,
  getMyRequests,
  getRequestById,
  acceptRequest,
  completeRequest
} from "../controllers/requestController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();
const prisma = new PrismaClient(); // ✅ initialize Prisma

/* CREATE REQUEST (Orphanage) */
router.post("/", protect, createRequest);

/* ALL REQUESTS (NGO dashboard) */
router.get("/", protect, getRequests);

/* ORPHANAGE REQUESTS */
router.get("/my-requests", protect, getMyRequests);

/* REQUEST DETAILS */
router.get("/:id", protect, getRequestById);

/* NGO ACCEPT REQUEST */
router.put("/:id/accept", protect, acceptRequest);

/* NGO COMPLETE REQUEST */
router.put("/:id/complete", protect, completeRequest);

/* GET MESSAGES FOR A REQUEST */
router.get("/:id/messages", protect, async (req, res) => {
  const { id } = req.params;

  try {
    const requestId = parseInt(id);
    if (isNaN(requestId)) return res.status(400).json({ error: "Invalid request ID" });

    const messages = await prisma.message.findMany({
      where: { requestId },
      orderBy: { createdAt: "asc" },
    });

    res.json(messages || []); // always return an array
  } catch (err) {
    console.error("Failed to fetch messages:", err);
    res.status(500).json({ error: "Failed to fetch messages" });
  }
});

export default router;