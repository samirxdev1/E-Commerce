const express = require("express");
const router = express.Router();
const db = require("../config/db");



router.get("/v1/products", async function (req, res, next) {
    try {
        const collectionRef = db.collection("products");
        const snapshot = await collectionRef.get();
        const products = [];
        snapshot.forEach(doc => {
            products.push({ id: doc.id, ...doc.data() });
        });
        res.status(200).json(products);
    } catch (error) {
        next(error);
    }
});

module.exports = router;
