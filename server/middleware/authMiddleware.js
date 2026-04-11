

// import jwt from "jsonwebtoken";
// import pkg from "@prisma/client";

// const { PrismaClient } = pkg;
// const prisma = new PrismaClient();

// export const protect = async (req, res, next) => {
//   try {
//     let token;

//     if (
//       req.headers.authorization &&
//       req.headers.authorization.startsWith("Bearer")
//     ) {
//       token = req.headers.authorization.split(" ")[1];
//     }

//     if (!token) {
//       return res.status(401).json({ message: "Not authorized, no token" });
//     }

//     const decoded = jwt.verify(token, process.env.JWT_SECRET);

//     const user = await prisma.user.findUnique({
//       where: { id: decoded.id },
//       select: {
//         id: true,
//         role: true,
//         organizationName: true,
//         contactPerson: true,
//         email: true,
//         phone: true,
//         username: true,
//         createdAt: true,
//       },
//     });

//     if (!user) {
//       return res.status(401).json({ message: "User not found" });
//     }

//     req.user = user;
//     next();
//   } catch (error) {
//     console.error("Auth middleware error:", error);
//     res.status(401).json({ message: "Not authorized" });
//   }
// };



import jwt from "jsonwebtoken";
import pkg from "@prisma/client";

const { PrismaClient } = pkg;
const prisma = new PrismaClient();

// export const protect = async (req, res, next) => {
//   let token;

//   if (req.headers.authorization?.startsWith("Bearer")) {
//     token = req.headers.authorization.split(" ")[1];

//     try {
//       const decoded = jwt.verify(token, process.env.JWT_SECRET);

//       req.user = await prisma.user.findUnique({
//         where: { id: decoded.id },
//         select: {
//           id: true,
//           role: true,
//           organizationName: true,
//           contactPerson: true,
//           email: true,
//           phone: true,
//           username: true,
//         },
//       });

//       next();
//     } catch (error) {
//       return res.status(401).json({ message: "Not authorized" });
//     }
//   }

//   if (!token) {
//     return res.status(401).json({ message: "No token" });
//   }
// };
export const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization?.startsWith("Bearer")) {
    token = req.headers.authorization.split(" ")[1];

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      const user = await prisma.user.findUnique({
        where: { id: decoded.id },
        select: {
          id: true,
          role: true,
          organizationName: true,
          contactPerson: true,
          email: true,
          phone: true,
          username: true,
        },
      });

      // 🔥 ADD THIS CHECK
      if (!user) {
        return res.status(401).json({ message: "User not found" });
      }

      req.user = user;

      return next(); // 🔥 IMPORTANT: return
    } catch (error) {
      return res.status(401).json({ message: "Not authorized" });
    }
  }

  return res.status(401).json({ message: "No token" });
};