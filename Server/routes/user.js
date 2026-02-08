import { Router } from "express";
const router = Router();

import { authCheck, adminCheck } from "../middlewares/authCheck.js";
import {
    listUsers,
    changeStetus,
    changeRole,
    userCart,
    getUserCart,
    emptyCart,
    saveAddress,
    saveOrder,
    getOrders
} from "../controllers/user.js";


router.get('/users', authCheck, adminCheck, listUsers);
router.post('/change-status',authCheck, adminCheck, changeStetus);
router.post('/change-role', authCheck, adminCheck,changeRole);

router.post('/user/cart',authCheck, userCart);
router.get('/user/cart', authCheck,getUserCart);
router.delete('/user/cart',authCheck, emptyCart);

router.post('/user/address', authCheck,saveAddress);

router.post('/user/order', authCheck,saveOrder);
router.get('/user/order', authCheck,getOrders);

export default router;