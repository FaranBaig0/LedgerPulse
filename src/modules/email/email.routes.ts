import { Router } from "express";
import { EmailController } from "./email.controller.js";

const router = Router();

router.get("/status", EmailController.getStatus);
router.get("/templates", EmailController.getTemplates);
router.post("/subscribe", EmailController.subscribe);

export default router;
