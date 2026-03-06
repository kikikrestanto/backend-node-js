require('dotenv').config();
const express = require('express');
const db = require('./config/db');
const loginRoutes = require("./routes/loginRoutes");
const barangRoutes = require("./routes/barangRoutes");

const app = express();
app.use(express.json()); 

const cors = require('cors');
app.use(cors());

app.use('/api', loginRoutes);
app.use('/api', barangRoutes);

const PORT = process.env.PORT || 9000;
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});
