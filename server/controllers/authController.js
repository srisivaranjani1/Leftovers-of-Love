





// import pkg from "@prisma/client";
// import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";

// const { PrismaClient } = pkg;
// const prisma = new PrismaClient();

// // Helper: Generate JWT
// const generateToken = (userId) => {
//   return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: "7d" });
// };

// export const register = async (req, res) => {
//   try {
//     console.log("Request body:", req.body);

//     const {
//       role,
//       organizationName,
//       contactPerson,
//       email,
//       phone,
//       username,
//       password
//     } = req.body;

//     if (
//       !role ||
//       !organizationName ||
//       !contactPerson ||
//       !email ||
//       !phone ||
//       !username ||
//       !password
//     ) {
//       return res.status(400).json({ message: "All fields are required" });
//     }

//     const existingUser = await prisma.user.findFirst({
//       where: {
//         OR: [{ email }, { username }]
//       }
//     });

//     if (existingUser) {
//       return res.status(400).json({ message: "Email or username already exists" });
//     }

//     const hashedPassword = await bcrypt.hash(password, 10);

//     const user = await prisma.user.create({
//       data: {
//         role,                 // NGO or ORPHANAGE
//         organizationName,     // ✅ matches schema
//         contactPerson,        // ✅ matches schema
//         email,
//         phone,
//         username,
//         password: hashedPassword
//       }
//     });

//     const token = generateToken(user.id);

//     res.status(201).json({
//       token,
//       user: {
//         id: user.id,
//         role: user.role,
//         organizationName: user.organizationName
//       }
//     });
//   } catch (err) {
//     console.error("REGISTER ERROR 👉", err);
//     res.status(500).json({ message: "Server error" });
//   }
// };
   
// // Login
// export const login = async (req, res) => {
//   try {
//     const { usernameOrEmail, password } = req.body;

//     if (!usernameOrEmail || !password) return res.status(400).json({ message: "All fields are required" });

//     const user = await prisma.user.findFirst({
//       where: { OR: [{ email: usernameOrEmail }, { username: usernameOrEmail }] },
//     });

//     if (!user) return res.status(400).json({ message: "Invalid credentials" });

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

//     const token = generateToken(user.id);
//     res.json({ token, user: { id: user.id, role: user.role, organization: user.organization } });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };






import pkg from "@prisma/client";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const { PrismaClient } = pkg;
const prisma = new PrismaClient();

const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};

// REGISTER
export const register = async (req, res) => {
  try {
    const {
      role,
      organizationName,
      contactPerson,
      email,
      phone,
      username,
      password,
    } = req.body;

    if (
      !role ||
      !organizationName ||
      !contactPerson ||
      !email ||
      !phone ||
      !username ||
      !password
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [{ email }, { username }],
      },
    });

    if (existingUser) {
      return res
        .status(400)
        .json({ message: "Email or username already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        role,
        organizationName,
        contactPerson,
        email,
        phone,
        username,
        password: hashedPassword,
      },
    });

    const token = generateToken(user.id);

    res.status(201).json({
      token,
      user: {
        id: user.id,
        role: user.role,
        organizationName: user.organizationName,
      },
    });
  } catch (err) {
    console.error("REGISTER ERROR 👉", err);
    res.status(500).json({ message: "Server error" });
  }
};
export const login = async (req, res) => {
  try {
    const { usernameOrEmail, password } = req.body;

    // ✅ correct validation
    if (!usernameOrEmail || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const user = await prisma.user.findFirst({
      where: {
        OR: [
          { email: usernameOrEmail },
          { username: usernameOrEmail },
        ],
      },
    });

    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = generateToken(user.id);

    res.json({
      token,
      user: {
        id: user.id,
        role: user.role,
        organizationName: user.organizationName,
      },
    });
  } catch (err) {
    console.error("LOGIN ERROR 👉", err);
    res.status(500).json({ message: "Server error" });
  }
};


export const getProfile = async (req, res) => {
  res.json(req.user);
};
