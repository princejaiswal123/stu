require('dotenv').config();
     const express = require('express');
const mongoose = require('mongoose');
   const app = express();
const routes = require('./routes');

app.use(express.json());
app.use(routes);

mongoose.connect(process.env.MONGO_URL).then(() => {
  app.listen(3000)
})