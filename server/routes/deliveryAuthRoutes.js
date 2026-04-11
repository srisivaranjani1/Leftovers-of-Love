import express from "express";
import {
  registerDelivery,
  loginDelivery,
} from "../controllers/deliveryAuthController.js";

const router = express.Router();

router.post("/register", registerDelivery);
router.post("/login", loginDelivery);

export default router;