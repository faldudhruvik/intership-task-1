const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const taskRoutes = require('./routes/taskRoutes');
const errorHandler = require('./middleware/errorHandler');

// Load environment variables from .env file
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/task_management';

// 1. Core Middlewares
app.use(cors({
  origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logger middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// 2. API Routes
app.use('/api/tasks', taskRoutes);

// Helper endpoint for frontend trigger-error button (/api/trigger-error)
app.get('/api/trigger-error', (req, res, next) => {
  const err = new Error('Global Express Error Test Triggered');
  err.statusCode = 500;
  next(err);
});

// 3. 404 Handler for Undefined Routes
app.use('*', (req, res, next) => {
  res.status(404).json({
    success: false,
    error: true,
    message: `Cannot ${req.method} ${req.originalUrl} - Route not found`
  });
});

// 4. Centralized Error Handler Middleware
app.use(errorHandler);

// 5. Connect to MongoDB and Start Express Server
const startServer = async () => {
  try {
    if (!MONGO_URI) {
      throw new Error('MONGO_URI is not defined in environment variables');
    }

    await mongoose.connect(MONGO_URI);
    console.log('MongoDB connected successfully');

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error(`Database connection error: ${error.message}`);
    process.exit(1);
  }
};

startServer();
