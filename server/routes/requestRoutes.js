// const express = require("express");
// const router = express.Router();
// const { createRequest, getRequests } = require("../controllers/requestController.js");
// const authMiddleware = require("../middleware/authMiddleware");

// router.post("/", authMiddleware, createRequest);
// router.get("/", getRequests);

// module.exports = router;


// import express from "express";
// import { createRequest, getRequests, getRequestById } from "../controllers/requestController.js";
// import { protect } from "../middleware/authMiddleware.js";

// const router = express.Router();

// router.post("/", protect, createRequest);
// router.get("/", protect, getRequests);
// router.get("/:id", protect, getRequestById);

// export default router;


import express from "express";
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

export default router;