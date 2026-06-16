const express = require("express");
const router = express.Router();
const { admin, db } = require("../config/db");

// GET /v1/product/:slug  — fetch a single product by slug from URL param
router.get("/v1/product/:slug", async function (req, res, next) {
    try {
        const { slug } = req.params;

        // Validate slug is provided
        if (!slug || slug.trim() === "") {
            return res.status(400).json({ error: "slug param is required." });
        }

        // Query Firestore for the product matching the slug
        const snapshot = await db
            .collection("products")
            .where("slug", "==", slug.trim())
            .limit(1)
            .get();

        // Product not found
        if (snapshot.empty) {
            return res.status(404).json({ error: `No product found with slug: "${slug}"` });
        }

        // Return the matched product
        const doc = snapshot.docs[0];
        const data = doc.data();

        const product = {
            id: doc.id,
            name: data.name,
            slug: data.slug,
            description: data.description,
            price: data.price,
            salePrice: data.salePrice,
            images: data.images,
            category: data.category,
            sku: data.sku,
            stockCount: data.stockCount,
            inStock: data.inStock,
            tags: data.tags,
            isFeatured: data.isFeatured,
            averageRating: data.averageRating,
            reviewCount: data.reviewCount,
            createdAt: data.createdAt,
            updatedAt: data.updatedAt
        };

        res.status(200).json(product);

    } catch (error) {
        next(error);
    }
});

module.exports = router;
