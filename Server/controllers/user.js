import prisma from '../config/prisma.js';
import jwt from 'jsonwebtoken';

export async function listUsers(req, res) {
    try {
        const users = await prisma.user.findMany({
            select: {
                id: true,
                email: true,
                role: true,
                enabled: true,
                createdAt: true,
            }
        });
        console.log("List users function called");
        res.status(200).json({ users: "List users requeast", users });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
}

export async function changeStetus(req, res) {
    try {
        const { id, enabled } = req.body;
        const enabledValue = (enabled === true || enabled === "true" || enabled === 1 || enabled === "1");
        const existingUser = await prisma.user.findUnique({
            where: { id: Number(id) }
        });
        console.log("enable User:", id, enabled, "=> parsed:", enabledValue);
        if (!existingUser) {
            return res.status(404).json({ message: "User not found" });
        }
        const user = await prisma.user.update({
            where: { id: Number(id) },
            data: { enabled: enabledValue }
        });
        console.log("Update Status users function called");
        res.status(200).json({ message: "Update Status request success", user });
    } catch (err) {
        if (err.code === 'P2025') {
            return res.status(404).json({ message: "User not found" });
        }
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
}

export async function changeRole(req, res) {
    try {
        const { id, role } = req.body;  
        const validRoles = ['user', 'admin'];
        if (!validRoles.includes(role)) {
            return res.status(400).json({ message: "Invalid role specified" });
        }
        const existingUser = await prisma.user.findUnique({
            where: { id: Number(id) }
        });
        if (!existingUser) {
            return res.status(404).json({ message: "User not found" });
        }
        const user = await prisma.user.update({
            where: { id: Number(id) },
            data: { role: role }
        });
        console.log("Update Role users function called");
        res.status(200).json({ users: "Update Role users requeast" ,user});
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
}

export async function userCart(req, res) {
    try {
        const{ cart }= req.body;
        const user = await prisma.user.findFirst({
            where: { email: req.user.email }
        });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        await prisma.productOnCart.deleteMany({
            where: { 
                orderedById: user.id 
            }
        });
        await prisma.cart.deleteMany({
            where: { 
                orderedById: user.id 
            }
        });

        let products = cart.map((item) => ({
            productId: item.id,
            count: item.count,
            price: item.price,
            orderedById: user.id
        }));

        let cartTotal = products.reduce((sum, item) => sum + item.price * item.count, 0);

        let newCart = await prisma.cart.create({
            data: {
                orderedById: user.id,
                cartTotal: cartTotal,
                products: {
                    create: products
                }
            }
        });
        
        console.log("Add Cart Role function called");
        res.status(200).json({ users: "Add Cart requeast" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
}

export async function getUserCart(req, res) {
    try {


        console.log("Get User Cart function called");
        res.status(200).json({ users: "Get User Cart requeast" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
}

export async function emptyCart(req, res) {
    try {


        console.log("Empty User Cart Role users function called");
        res.status(200).json({ users: "Empty User Cart requeast" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
}

export async function saveAddress(req, res) {
    try {


        console.log("Save Address function called");
        res.status(200).json({ users: "Save Address requeast" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
}

export async function saveOrder(req, res) {
    try {


        console.log("Save oder function called");
        res.status(200).json({ users: "Save oder Cart requeast" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
}

export async function getOrders(req, res) {
    try {

        console.log("Get orders function called");
        res.status(200).json({ users: "Get orders requeast" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
}
