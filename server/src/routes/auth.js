import { Router } from "express";
import { downloadBrochure, login, register } from "../controllers/auth.controller.js";


const router = Router();

router.post("/register", register);
router.post("/login", login);
router.post("/brochure", downloadBrochure);

export default router;