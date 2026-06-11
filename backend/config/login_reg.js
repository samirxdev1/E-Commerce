const express = require('express');
const env = require('dotenv');
const db = require('./config/db');
const errorHandler = require('./middlewares/errorMiddleware');
const bodyparser =require('body-parser')
//const { creteClient } = require('')

env.config();



const app = express();
const PORT = 3000;

app.use(express.json());

app.use(bodyparser.urlencoded({ extended:true}));