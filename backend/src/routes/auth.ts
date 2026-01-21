import { Router } from "express";
import bcrypt from "bcrypt";
import { prisma } from "../prisma";
import { signAccessToken, signRefreshToken } from "../utils/jwt";
import { verifyRefreshToken } from "../utils/jwt";
const router = Router();

router.post("/register", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password required" });
  }

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return res.status(400).json({ message: "User already exists" });
  }

  const hashed = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: { email, password: hashed }
  });

  res.status(201).json({ id: user.id, email: user.email });
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const accessToken = signAccessToken({ userId: user.id });
  const refreshToken = signRefreshToken({ userId: user.id });

  res.cookie("jid", refreshToken, {
    httpOnly: true,
    sameSite: "strict",
    path: "/auth/refresh"
  });

  res.json({ accessToken });
});
router.post("/refresh", async (req, res) => {
  const token = req.cookies.jid;

  if (!token) {
    return res.status(401).json({ message: "Missing refresh token" });
  }

  try {
    const payload = verifyRefreshToken(token);

    const newAccessToken = signAccessToken({
      userId: payload.userId
    });

    res.json({ accessToken: newAccessToken });
  } catch {
    return res.status(401).json({ message: "Invalid refresh token" });
  }
});
router.post("/logout", (_req, res) => {
  res.clearCookie("jid", {
    path: "/auth/refresh"
  });

  res.json({ success: true });
});

export default router;
