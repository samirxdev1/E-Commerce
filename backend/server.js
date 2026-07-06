const express = require('express');
const cors = require('cors');
const env = require('dotenv');
const errorHandler = require('./middleware/errorMiddleware.js');
const productRouter = require('./routes/all_product_get.js');
const seedProductRouter = require('./routes/admin/productRoutes.js');
const specificProductRouter = require('./routes/get_specific_product.js');
const cookieParser = require("cookie-parser");

env.config();

const app = express();
const PORT = 3000;

// Enable CORS for all routes - Allow Everyone
app.use(cors({
  origin: ["http://localhost:5173", "https://itm-bca-ecom.vercel.app", "https://e-commerce-production-ba09.up.railway.app"],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}));


app.use(cookieParser());

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello World! Frome Backend');
});

app.use(productRouter);

app.use(seedProductRouter);

app.use(specificProductRouter);

app.use("/api/auth", require("./routes/auth"));
app.use("/api/user", require("./routes/userRoutes"));
app.use("/v1/user/orders", require("./routes/orderRoutes"));

// Error handler must be last
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
