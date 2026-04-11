import pkg from "@prisma/client";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const { PrismaClient } = pkg;
const prisma = new PrismaClient();

const generateToken = (id) => {
  return jwt.sign({ id, role: "DELIVERY" }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};

// ✅ REGISTER DELIVERY PARTNER
export const registerDelivery = async (req, res) => {
  try {
    const { name, email, password, phone, vehicleType } = req.body;

    if (!name || !email || !password || !phone || !vehicleType ) {
      return res.status(400).json({ message: "All fields required" });
    }

    const existing = await prisma.deliveryPartner.findUnique({
      where: { email },
    });

    if (existing) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const hashed = await bcrypt.hash(password, 10);

    const partner = await prisma.deliveryPartner.create({
      data: {
        name,
        email,
        password: hashed,
        phone,
        vehicleType,
      },
    });

    const token = generateToken(partner.id);

    res.status(201).json({
      token,
      partner: {
        id: partner.id,
        name: partner.name,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ LOGIN DELIVERY PARTNER
export const loginDelivery = async (req, res) => {
  try {
    const { email, password } = req.body;

    const partner = await prisma.deliveryPartner.findUnique({
      where: { email },
    });

    if (!partner) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const match = await bcrypt.compare(password, partner.password);

    if (!match) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = generateToken(partner.id);

    res.json({
      token,
      partner: {
        id: partner.id,
        name: partner.name,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};