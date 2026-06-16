import { Router } from "express";

const router = Router();

router.get("/", (req, res) => res.json({ hello: "cold-mailer api" }));

export default router;
