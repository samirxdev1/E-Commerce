const express = require('express');
const cors = require('cors');
const env = require('dotenv');
const errorHandler = require('./middlewares/errorMiddleware.js');
const productRouter = require('./routes/all_product_get.js');
const seedProductRouter = require('./routes/admin/productRoutes.js');
const specificProductRouter = require('./routes/get_specific_product.js');

env.config();

const app = express();
const PORT = 3000;

// Enable CORS for all routes - Allow Everyone
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: false
}));

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello World! Frome Backend');
});

app.use(productRouter);

app.use(seedProductRouter);

app.use(specificProductRouter);

app.use(errorHandler);


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
