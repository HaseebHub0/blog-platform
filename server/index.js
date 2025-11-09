const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://muhammadhaseeb9323_db_user:w7cE89Y9oYbNuSl0@blog.sgpmqnz.mongodb.net/blog-platform?appName=blog';

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB');
  })
  .catch((error) => {
    console.error('❌ MongoDB connection error:', error.message);
  });

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Hello World! API is working 🚀' });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Server is running',
    timestamp: new Date().toISOString()
  });
});

// Test route to verify API is working
app.get('/api/test', (req, res) => {
  res.json({ 
    message: 'API routes are working',
    routes: ['/api/auth/register', '/api/auth/login', '/api/auth/profile']
  });
});

// Auth routes
try {
  const authRoutes = require('./routes/auth');
  app.use('/api/auth', authRoutes);
  console.log('✅ Auth routes loaded successfully');
} catch (error) {
  console.error('❌ Error loading auth routes:', error.message);
  console.error(error.stack);
}

// Posts routes
try {
  const postsRoutes = require('./routes/posts');
  app.use('/api/posts', postsRoutes);
  console.log('✅ Posts routes loaded successfully');
} catch (error) {
  console.error('❌ Error loading posts routes:', error.message);
  console.error(error.stack);
}

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});

