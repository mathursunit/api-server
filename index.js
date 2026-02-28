const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    status: 'online',
    message: 'Welcome to the api.sunitmathur.com backend!',
    timestamp: new Date().toISOString()
  });
});

app.listen(port, () => {
  console.log(`Backend API listening on port ${port}`);
});
