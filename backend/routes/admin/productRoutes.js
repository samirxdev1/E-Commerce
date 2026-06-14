const express = require('express');
const router = express.Router();
const { seedSingleProduct } = require('../../controllers/admin/productController');

// Route for admin to seed/create a new product
router.post('/v1/admin/products/seed', seedSingleProduct);

module.exports = router;
