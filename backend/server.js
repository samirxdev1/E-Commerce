const express = require('express');
const env = require('dotenv');

env.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Hello World! Frome Backend');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
