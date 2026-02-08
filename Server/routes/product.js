import { Router } from "express";
import { create, list, remove,update, listby, searchFilter } from "../controllers/product.js";
const router = Router();

router.post('/product', create);
router.get('/products/:conunt', list);
router.put('/product/:id', update);
router.delete('/product/:id', remove);
router.post('/productby', listby);
router.post('/search/filters', searchFilter);

export default router;