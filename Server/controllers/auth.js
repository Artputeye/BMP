import prisma from '../config/prisma.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

//Register function
export async function register(req, res) {
    try {
        // Logic for user registration
        const { username,email, password } = req.body;
        console.log( email, password);

        if (!username) {
            return res.status(400).json({ message: "Username is required" });
        }   
        if (!email) {
            return res.status(400).json({ message: "email are required" });
        }
        if (!password) {
            return res.status(400).json({ message: "Password is required" });
        }

        // Check if user already exists
        const existingUser = await prisma.user.findFirst({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ message: "Email already in use" });
        }
        const existingUsername = await prisma.user.findFirst({ where: { username } });
        if (existingUsername) {
            return res.status(400).json({ message: "Username already in use" });
        }   

        // Hash password and create user
        const hashedPassword = await bcrypt.hash(password, 10);
        console.log(hashedPassword);
        const newUser = await prisma.user.create({
            data: {
                username,
                email,
                password: hashedPassword
            }
        });
        res.status(201).json({ message: "Registered successfully", user: newUser });

    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Server error" });
    }
}

//Login function
export async function login(req, res) {
    try {
        // Logic for user login
        const { username,email, password } = req.body;

        console.log(email, password);
        if (!email) {
            return res.status(400).json({ message: "Email are required" });
        }
        if (!password) {
            return res.status(400).json({ message: "Password is required" });
        }

        const user = await prisma.user.findFirst({ where: { email } });
        if (!user || !user.enabled) {
            return res.status(400).json({ message: "User not found" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Password Invalid" });
        }

        const playload = { 
            id: user.id, 
            username: user.username,
            role:user.role 
        };
        console.log(playload);
        const token = jwt.sign(playload, process.env.SECRET, { expiresIn: '1d' },(err, token) => {
            if (err) {
                console.log(err);
                return res.status(500).json({ message: "Error generating token" });
            }
            res.json({playload, token });
        });
        console.log(token);

    }
    catch (err) {
        console.log(err);
        res.status(500).json({ message: "Server error" });
    }
}

//Current user function
export async function currentUser(req, res) {
    try {
        // Logic to get current user details
        const userId = req.user.id;
        const user = await prisma.user.findUnique({ where: { id: userId } });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json({ message: "Current user details" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
}




