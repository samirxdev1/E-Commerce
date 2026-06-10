const express = require('express');
const env = require('dotenv');
const db = require('./config/db');
const errorHandler = require('./middlewares/errorMiddleware');


env.config();



const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello World! Frome Backend');
});


app.use(errorHandler);


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
