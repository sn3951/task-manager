import { Router } from "express";
import { prisma } from "../prisma";
import { requireAuth, AuthRequest } from "../middleware/auth";

const router = Router();

router.use(requireAuth);

/**
 * CREATE task
 */
router.post("/", async (req: AuthRequest, res) => {
  const { title, description } = req.body;

  if (!title) {
    return res.status(400).json({ message: "Title is required" });
  }

  const task = await prisma.task.create({
    data: {
      title,
      description,
      userId: req.user!.userId
    }
  });

  res.status(201).json(task);
});

/**
 * GET tasks (pagination + filter)
 */
router.get("/", async (req: AuthRequest, res) => {
  const { page = "1", limit = "10", status, search } = req.query;

  const skip = (Number(page) - 1) * Number(limit);

  const where: any = {
    userId: req.user!.userId
  };

  if (status) where.status = status;
  if (search) {
    where.title = {
      contains: String(search),
      mode: "insensitive"
    };
  }

  const [tasks, total] = await Promise.all([
    prisma.task.findMany({
      where,
      skip,
      take: Number(limit),
      orderBy: { createdAt: "desc" }
    }),
    prisma.task.count({ where })
  ]);

  res.json({
    data: tasks,
    meta: {
      total,
      page: Number(page),
      limit: Number(limit)
    }
  });
});

/**
 * UPDATE task
 */
router.put("/:id", async (req: AuthRequest, res) => {
  const id = Number(req.params.id);

  const task = await prisma.task.findUnique({ where: { id } });
  if (!task || task.userId !== req.user!.userId) {
    return res.status(404).json({ message: "Task not found" });
  }

  const updated = await prisma.task.update({
    where: { id },
    data: req.body
  });

  res.json(updated);
});

/**
 * DELETE task
 */
router.delete("/:id", async (req: AuthRequest, res) => {
  const id = Number(req.params.id);

  const task = await prisma.task.findUnique({ where: { id } });
  if (!task || task.userId !== req.user!.userId) {
    return res.status(404).json({ message: "Task not found" });
  }

  await prisma.task.delete({ where: { id } });
  res.json({ success: true });
});

/**
 * TOGGLE status
 */
router.patch("/:id/toggle", async (req: AuthRequest, res) => {
  const id = Number(req.params.id);

  const task = await prisma.task.findUnique({ where: { id } });
  if (!task || task.userId !== req.user!.userId) {
    return res.status(404).json({ message: "Task not found" });
  }

  const updated = await prisma.task.update({
    where: { id },
    data: {
      status: task.status === "done" ? "pending" : "done"
    }
  });

  res.json(updated);
});

export default router;
