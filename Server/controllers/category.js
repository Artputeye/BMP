import prisma from '../config/prisma.js';

//Create function
export async function create(req, res) {
    try {
        const name = req.body.name;
        console.log(name);
        const categories = await prisma.category.create({
            data: {
                name: name
            }
        });

        res.send(categories)
        console.log(categories);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
}

//List function
export async function list(req, res) {
    try {
        const categories = await prisma.category.findMany();
        res.send(categories);
        console.log(categories);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
}

//Remove function
export async function remove(req, res) {
    try {
        const id = parseInt(req.params.id);
        const category = await prisma.category.delete({
            where: { id: Number(id) }
        });
        res.send(category);
        console.log(category);

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
}