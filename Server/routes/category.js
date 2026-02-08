import { Router } from "express";
import { create, list, remove } from "../controllers/category.js";
const router = Router();

router.post('/categories',create);
router.get('/categories',list);
router.delete('/categories/:id',remove);

export default router;