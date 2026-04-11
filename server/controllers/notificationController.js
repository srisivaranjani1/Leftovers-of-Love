import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

/* ================================
   GET USER NOTIFICATIONS
================================ */
export const getNotifications = async (req, res) => {
  try {
    const notifications = await prisma.notification.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: "desc" }
    });

    res.json(notifications);
  } catch (error) {
    console.error("GET NOTIFICATIONS ERROR 👉", error);
    res.status(500).json({ message: "Server error" });
  }
};

/* ================================
   MARK AS READ
================================ */
export const markAsRead = async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    const updated = await prisma.notification.updateMany({
  where: {
    id,
    userId: req.user.id
  },
  data: { isRead: true }
});

    res.json(updated);
  } catch (error) {
    console.error("MARK READ ERROR 👉", error);
    res.status(500).json({ message: "Server error" });
  }
};