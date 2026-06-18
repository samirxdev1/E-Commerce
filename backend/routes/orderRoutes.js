const express = require('express');
const router = express.Router();
const verifyToken = require('../middleware/verifyToken');
const { createOrder, getUserOrders } = require('../controllers/orderController');

// POST route for creating a new order
// verifyToken middleware ensures only logged-in users can access this
router.post('/', verifyToken, createOrder);

// GET route for fetching a user's orders
router.get('/', verifyToken, getUserOrders);

module.exports = router;
