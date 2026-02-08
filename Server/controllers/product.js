import prisma from '../config/prisma.js';

export async function create(req, res) {
    try {
        const { name, title, description, price, categoryId, quantity, image } = req.body;
        const product = await prisma.product.create({
            data: {
                name: name,
                title: title,
                description: description,
                price: parseFloat(price),
                categoryId: parseInt(categoryId, 10),
                quantity: parseInt(quantity, 10),
                inStock: parseInt(quantity, 10), // 👈 optional: sync ให้ inStock เท่ากับ quantity ตอนสร้าง
                images: {
                    create: image?.map((item) => ({
                        asset_id: item.asset_id,
                        public_id: item.public_id,
                        url: item.url,
                        secure_url: item.secure_url
                    })) || []
                }
            }
        });

        res.status(201).json({ message: "Product created successfully", product });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
}

export async function list(req, res) {
    try {
        const conunt = parseInt(req.params.conunt, 10);

        const products = await prisma.product.findMany({
            ...(conunt ? { take: conunt } : {}),
            orderBy: { createdAt: 'desc' },
            include: {
                images: true,
                category: true
            }
        });
        res.status(200).json({ total: conunt, products });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
}

export async function update(req, res) {
    try {
        const { name, title, description, price, categoryId, quantity, image } = req.body;
        const productId = Number(req.params.id);

        // delete existing images
        await prisma.imageProduct.deleteMany({
            where: { productId }
        });

        // update product
        const product = await prisma.product.update({
            where: { id: productId },
            data: {
                name,
                title,
                description,
                price: parseFloat(price),
                categoryId: parseInt(categoryId, 10),
                quantity: parseInt(quantity, 10),
                inStock: parseInt(quantity, 10),
                images: {
                    create: image?.map((item) => ({
                        asset_id: item.asset_id,
                        public_id: item.public_id,
                        url: item.url,
                        secure_url: item.secure_url
                    })) || []
                }
            }
        });

        res.status(200).json({ message: "Product updated successfully", product });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
}

export async function remove(req, res) {
    try {

        const id = parseInt(req.params.id, 10);
        await prisma.product.delete({
            where: { id: Number(id) }
        });
        res.status(200).json({ message: "Product deleted successfully" });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
}

export async function listby(req, res) {
    try {
        const { sort, order, limit } = req.body;
        console.log(sort, order, limit);

        const products = await prisma.product.findMany({
            take: limit ? parseInt(limit) : undefined,  // ✅ แปลงเป็น Int
            orderBy: { [sort]: order },                 // ✅ order เป็น "asc" | "desc"
            include: { category: true }
        });

        res.status(200).json({ products });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
}

async function handleQuery(query) {
    const products = await prisma.product.findMany({
        where: {
            title: {
                contains: query,
            }
        },
        include: { 
            category: true, 
            images: true 
        }
    });
    return products;
}

async function handlePrice(priceRange) {
    const products = await prisma.product.findMany({
        where: {
            price: {
                gte: priceRange[0],
                lte: priceRange[1],
            }
        }, include: { category: true, images: true }

    });
    return products;
}

async function handleCategory(categoryId) {
    const products = await prisma.product.findMany({
        where: {
            categoryId: {
                in: categoryId.map(id => Number(id)),
            }

        }, include: { category: true, images: true }


    });
    return products;
}


export async function searchFilter(req, res) {
    try {
        const { query, price, category } = req.body;
        let results = [];

        if (query) {
            console.log("Query:", query);
            results = await handleQuery(query);
            console.log("Query Results:", results.length);
        }
        if (category) {
            console.log("Category:", category);
            const categoryResults = await handleCategory(category);
            results = results.length ? results.filter(p => categoryResults.some(cr => cr.id === p.id)) : categoryResults;
            console.log("Category Results:", categoryResults.length);
        }
        if (price) {
            console.log("Price:", price);
            const priceResults = await handlePrice(price);
            results = results.length ? results.filter(p => priceResults.some(pr => pr.id === p.id)) : priceResults;
            console.log("Price Results:", priceResults.length);
        }

        res.status(200).json({ products: results });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
}
