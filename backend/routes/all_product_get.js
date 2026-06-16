const express = require("express");
const router = express.Router();
const { admin, db } = require("../config/db");

router.get("/v1/products", async function (req, res, next) {
    try {
        const collectionRef = db.collection("products");
        const snapshot = await collectionRef.get();
        const products = [];
        snapshot.forEach(doc => {
            const data = doc.data();
            products.push({
                id: doc.id,
                name: data.name,
                images: data.images,
                price: data.price,
                salePrice: data.salePrice,
                isFeatured: data.isFeatured,
                slug: data.slug
            });
        });
        res.status(200).json(products);
    } catch (error) {
        next(error);
    }
});

module.exports = router;
