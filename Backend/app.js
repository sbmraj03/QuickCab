const express = require('express');
const cors = require('cors');

const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// rotues
app.get('/', (req, res) => {
    res.send("Server is Running");
});

module.exports = app;