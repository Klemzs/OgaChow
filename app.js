const express = require('express');
const app = express();

const connectDB = require('./Config/Database');
const userRoutes = require('./Routes/UserRoutes');
require('dotenv').config();

// connect to database
connectDB();

// Middleware
app.use(express.json());

// Routes
app.use('/api/users', userRoutes);

// Start the server
const PORT = process.env.PORT || 4050;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});