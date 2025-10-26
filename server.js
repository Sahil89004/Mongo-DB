const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');
const productRoutes = require('./routes/productRoutes');

// Load environment variables
require('dotenv').config({ path: './config.env' });

// Initialize Express app
const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors()); // Enable CORS for all routes
app.use(express.json()); // Parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Routes
app.use('/products', productRoutes);

// Root route
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Product CRUD API is running!',
    version: '1.0.0',
    endpoints: {
      'POST /products': 'Create a new product',
      'GET /products': 'Get all products',
      'GET /products/:id': 'Get a product by ID',
      'PUT /products/:id': 'Update a product by ID',
      'DELETE /products/:id': 'Delete a product by ID',
      'GET /products/category/:category': 'Get products by category',
      'GET /products/price/:minPrice/:maxPrice': 'Get products by price range'
    },
    example: {
      createProduct: {
        method: 'POST',
        url: '/products',
        body: {
          name: 'Smartphone',
          price: 699,
          category: 'Electronics'
        }
      }
    }
  });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'Server is healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// 404 handler for undefined routes
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    availableRoutes: [
      'GET /',
      'GET /health',
      'POST /products',
      'GET /products',
      'GET /products/:id',
      'PUT /products/:id',
      'DELETE /products/:id',
      'GET /products/category/:category',
      'GET /products/price/:minPrice/:maxPrice'
    ]
  });
});

// Global error handler
app.use((error, req, res, next) => {
  console.error('Global error handler:', error);
  
  res.status(error.status || 500).json({
    success: false,
    message: error.message || 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { stack: error.stack })
  });
});

// Get port from environment or default to 3000
const PORT = process.env.PORT || 3000;

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📱 API available at http://localhost:${PORT}`);
  console.log(`🏥 Health check at http://localhost:${PORT}/health`);
  console.log(`📚 API documentation at http://localhost:${PORT}/`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received. Shutting down gracefully...');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('SIGINT received. Shutting down gracefully...');
  process.exit(0);
});

module.exports = app;
