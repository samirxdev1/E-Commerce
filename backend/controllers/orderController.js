const { db } = require("../config/db");

const createOrder = async (req, res) => {
  try {
    const { items, totalAmount, shippingAddress, paymentInfo } = req.body;
    
    // User ID comes from the verified token (set by verifyToken middleware)
    const userId = req.user.uid;

    if (!items || !items.length || !totalAmount || !shippingAddress) {
      return res.status(400).json({ error: "Missing required fields: items, totalAmount, or shippingAddress" });
    }

    const orderData = {
      userId,
      items,
      totalAmount,
      shippingAddress,
      paymentInfo: paymentInfo || {},
      status: "Pending",
      createdAt: new Date().toISOString(),
    };

    // Save order to Firestore 'orders' collection
    const docRef = await db.collection("orders").add(orderData);

    res.status(201).json({
      message: "Order created successfully",
      orderId: docRef.id,
      order: orderData
    });
  } catch (error) {
    console.error("Error creating order:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

const getUserOrders = async (req, res) => {
  try {
    const userId = req.user.uid;

    const snapshot = await db.collection("orders")
      .where("userId", "==", userId)
      .get();

    if (snapshot.empty) {
      return res.status(200).json({ orders: [] });
    }

    const orders = [];
    snapshot.forEach(doc => {
      orders.push({ id: doc.id, ...doc.data() });
    });

    // Sort by createdAt descending (newest first)
    orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.status(200).json({ orders });
  } catch (error) {
    console.error("Error fetching user orders:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

module.exports = {
  createOrder,
  getUserOrders
};
