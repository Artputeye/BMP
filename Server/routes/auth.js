import { Router } from "express";
import { register, login, currentUser } from "../controllers/auth.js";
const router = Router();

router.post('/register', register);
router.post('/login', login);
router.post('/current-user',currentUser);
router.post('/current-admin',currentUser);

export default router; 