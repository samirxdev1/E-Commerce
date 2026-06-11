const express = require('express');
const env = require('dotenv');
const db = require('./config/db');
const errorHandler = require('./middlewares/errorMiddleware');
const {all_product_get} = require('./routes/all_product_get');

env.config();



const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello World! Frome Backend');
});

app.get('/v1/products',(req, res, next) => {
    all_product_get(req, res, next);
});



app.use(errorHandler);


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
