require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

require('./config/db');

const authRoutes = require('./routes/auth');
const busRoutes = require("./routes/buses");
const bookingRoutes = require('./routes/bookings');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, '..', 'web')));

app.use('/api/auth', authRoutes);
app.use("/api/buses", busRoutes);
app.use('/api/bookings', bookingRoutes);

app.get('/api/health', (req, res) => {
    res.json({ status: "web" });
});

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});