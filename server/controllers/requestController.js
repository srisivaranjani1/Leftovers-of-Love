// import { PrismaClient } from "@prisma/client";

// const prisma = new PrismaClient();

// /* ================================
//    CREATE REQUEST (ORPHANAGE)
// ================================ */

// export const createRequest = async (req, res) => {
//   try {
//     const { title, description, category, quantity, address, contact } = req.body;

//     if (!title || !description || !category || !quantity || !address || !contact) {
//       return res.status(400).json({ message: "All fields are required" });
//     }

//     if (req.user.role !== "ORPHANAGE") {
//       return res.status(403).json({ message: "Only orphanage can create requests" });
//     }

//     const newRequest = await prisma.request.create({
//       data: {
//         title,
//         description,
//         category,
//         quantity,
//         address,
//         contact,
//         status: "OPEN",
//         user: { connect: { id: req.user.id } }
//       }
//     });

//     /* 🔔 NOTIFY ALL NGOs ABOUT NEW REQUEST */
//     const ngos = await prisma.user.findMany({
//       where: { role: "NGO" },
//       select: { id: true }
//     });

//     for (const ngo of ngos) {
//       await prisma.notification.create({
//         data: {
//           message: "🆕 New request available from an orphanage",
//           userId: ngo.id
//         }
//       });
//     }

//     res.status(201).json(newRequest);

//   } catch (error) {
//     console.error("CREATE REQUEST ERROR 👉", error);
//     res.status(500).json({ message: "Server error" });
//   }
// };


// /* ================================
//    GET ALL REQUESTS (NGO)
// ================================ */

// export const getRequests = async (req, res) => {
//   try {
//     const requests = await prisma.request.findMany({
//       include: {
//         user: {
//           select: {
//             id: true,
//             organizationName: true,
//             role: true
//           }
//         }
//       },
//       orderBy: { createdAt: "desc" }
//     });

//     res.json(requests);

//   } catch (error) {
//     console.error("GET REQUESTS ERROR 👉", error);
//     res.status(500).json({ message: "Server error" });
//   }
// };


// /* ================================
//    GET MY REQUESTS (ORPHANAGE)
// ================================ */

// export const getMyRequests = async (req, res) => {
//   try {
//     const requests = await prisma.request.findMany({
//       where: { userId: req.user.id },
//       orderBy: { createdAt: "desc" }
//     });

//     res.json(requests);

//   } catch (error) {
//     console.error("GET MY REQUESTS ERROR 👉", error);
//     res.status(500).json({ message: "Server error" });
//   }
// };


// /* ================================
//    GET REQUEST BY ID
// ================================ */

// export const getRequestById = async (req, res) => {
//   try {
//     const id = parseInt(req.params.id);

//     const request = await prisma.request.findUnique({
//       where: { id },
//       include: {
//         user: {
//           select: {
//             organizationName: true,
//             contactPerson: true,
//             phone: true,
//             email: true,
//             role: true
//           }
//         },
//         acceptedBy: {
//           select: {
//             organizationName: true,
//             phone: true,
//             email: true
//           }
//         }
//       }
//     });

//     if (!request) {
//       return res.status(404).json({ message: "Request not found" });
//     }

//     res.json(request);

//   } catch (error) {
//     console.error("GET REQUEST BY ID ERROR:", error);
//     res.status(500).json({ message: "Server error" });
//   }
// };


// /* ================================
//    ACCEPT REQUEST (NGO)
// ================================ */

// export const acceptRequest = async (req, res) => {
//   try {
//     const id = parseInt(req.params.id);

//     if (req.user.role !== "NGO") {
//       return res.status(403).json({ message: "Only NGO can accept requests" });
//     }

//     const updated = await prisma.request.update({
//       where: { id },
//       data: {
//         status: "IN_PROCESS",
//         acceptedById: req.user.id
//       }
//     });

//     /* 🔔 NOTIFY ORPHANAGE */
//     await prisma.notification.create({
//       data: {
//         message: "🤝 Your request has been accepted by an NGO",
//         userId: updated.userId
//       }
//     });

//     res.json(updated);

//   } catch (error) {
//     console.error("ACCEPT REQUEST ERROR 👉", error);
//     res.status(500).json({ message: "Accept failed" });
//   }
// };


// /* ================================
//    COMPLETE REQUEST (NGO)
// ================================ */

// export const completeRequest = async (req, res) => {
//   try {
//     const id = parseInt(req.params.id);

//     if (req.user.role !== "NGO") {
//       return res.status(403).json({ message: "Only NGO can complete requests" });
//     }

//     const updated = await prisma.request.update({
//       where: { id },
//       data: { status: "COMPLETED" }
//     });

//     /* 🔔 NOTIFY ORPHANAGE */
//     await prisma.notification.create({
//       data: {
//         message: "✅ Your request has been completed",
//         userId: updated.userId
//       }
//     });

//     res.json(updated);

//   } catch (error) {
//     console.error("COMPLETE REQUEST ERROR 👉", error);
//     res.status(500).json({ message: "Completion failed" });
//   }
// };


import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

/* ================================
   CREATE REQUEST (ORPHANAGE)
================================ */
export const createRequest = async (req, res) => {
  try {
    const { title, description, category, quantity, address, contact } = req.body;

    if (!title || !description || !category || !quantity || !address || !contact) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (req.user.role !== "ORPHANAGE") {
      return res.status(403).json({ message: "Only orphanage can create requests" });
    }

    const newRequest = await prisma.request.create({
      data: {
        title,
        description,
        category,
        quantity,
        address,
        contact,
        status: "OPEN",
        user: { connect: { id: req.user.id } }
      }
    });

    /* 🔔 NOTIFY ALL NGOs WITH DETAILS */
    const ngos = await prisma.user.findMany({
      where: { role: "NGO" },
      select: { id: true }
    });

    for (const ngo of ngos) {
      await prisma.notification.create({
        data: {
          message: `🆕 New request from ${req.user.organizationName} (${req.user.contactPerson})`,
          userId: ngo.id
        }
      });
    }

    res.status(201).json(newRequest);

  } catch (error) {
    console.error("CREATE REQUEST ERROR 👉", error);
    res.status(500).json({ message: "Server error" });
  }
};

/* ================================
   GET ALL REQUESTS (NGO)
================================ */
export const getRequests = async (req, res) => {
  try {
    const requests = await prisma.request.findMany({
      include: {
        user: {
          select: {
            organizationName: true,
            contactPerson: true,
            phone: true
          }
        }
      },
      orderBy: { createdAt: "desc" }
    });

    res.json(requests);

  } catch (error) {
    console.error("GET REQUESTS ERROR 👉", error);
    res.status(500).json({ message: "Server error" });
  }
};

/* ================================
   GET MY REQUESTS (ORPHANAGE)
================================ */
export const getMyRequests = async (req, res) => {
  try {
    const requests = await prisma.request.findMany({
      where: { userId: req.user.id },
      include: {
        user: {
          select: {
            organizationName: true,
            contactPerson: true
          }
        }
      },
      orderBy: { createdAt: "desc" }
    });

    res.json(requests);

  } catch (error) {
    console.error("GET MY REQUESTS ERROR 👉", error);
    res.status(500).json({ message: "Server error" });
  }
};

/* ================================
   GET REQUEST BY ID
================================ */
export const getRequestById = async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    const request = await prisma.request.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            organizationName: true,
            contactPerson: true,
            phone: true,
            email: true
          }
        },
        acceptedBy: {
          select: {
            organizationName: true,
            phone: true
          }
        }
      }
    });

    if (!request) {
      return res.status(404).json({ message: "Request not found" });
    }

    res.json(request);

  } catch (error) {
    console.error("GET REQUEST BY ID ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/* ================================
   ACCEPT REQUEST (NGO)
================================ */
export const acceptRequest = async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    if (req.user.role !== "NGO") {
      return res.status(403).json({ message: "Only NGO can accept requests" });
    }

    const updated = await prisma.request.update({
      where: { id },
      data: {
        status: "IN_PROCESS",
        acceptedById: req.user.id
      }
    });

    await prisma.notification.create({
    data: {
      message: `🤝 Your request "${updated.title}" was accepted by ${req.user.organizationName}`,
      userId: updated.userId
    }
  });

    res.json(updated);

  } catch (error) {
    console.error("ACCEPT REQUEST ERROR 👉", error);
    res.status(500).json({ message: "Accept failed" });
  }
};

/* ================================
   COMPLETE REQUEST (NGO)
================================ */
export const completeRequest = async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    if (req.user.role !== "NGO") {
      return res.status(403).json({ message: "Only NGO can complete requests" });
    }

    const updated = await prisma.request.update({
      where: { id },
      data: { status: "COMPLETED" }
    });

    await prisma.notification.create({
      data: {
        message: `✅ Request completed by ${req.user.organizationName}`,
        userId: updated.userId
      }
    });

    res.json(updated);

  } catch (error) {
    console.error("COMPLETE REQUEST ERROR 👉", error);
    res.status(500).json({ message: "Completion failed" });
  }
};