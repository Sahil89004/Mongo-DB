const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3001; // Different port to avoid conflict

// Middleware
app.use(cors());
app.use(express.json());

// In-memory storage for demo (simulating database)
let products = [
  {
    _id: 'demo1',
    name: 'Laptop',
    price: 1200,
    category: 'Electronics',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: 'demo2', 
    name: 'Wireless Mouse',
    price: 25,
    category: 'Accessories',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: 'demo3',
    name: 'Notebook',
    price: 5,
    category: 'Stationery',
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

let nextId = 4;

// Routes
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Product CRUD API Demo - Running Live!',
    version: '1.0.0',
    note: 'This is a demo version with in-memory storage',
    endpoints: {
      'POST /products': 'Create a new product',
      'GET /products': 'Get all products',
      'GET /products/:id': 'Get a product by ID',
      'PUT /products/:id': 'Update a product by ID',
      'DELETE /products/:id': 'Delete a product by ID'
    }
  });
});

app.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'Server is healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// CREATE - Add a new product
app.post('/products', (req, res) => {
  try {
    const { name, price, category } = req.body;

    if (!name || !price || !category) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields. Please provide name, price, and category.'
      });
    }

    const newProduct = {
      _id: `demo${nextId++}`,
      name: name.trim(),
      price: parseFloat(price),
      category: category.trim(),
      createdAt: new Date(),
      updatedAt: new Date()
    };

    products.push(newProduct);

    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      data: newProduct
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal server error while creating product',
      error: error.message
    });
  }
});

// READ - Get all products
app.get('/products', (req, res) => {
  try {
    res.status(200).json({
      success: true,
      count: products.length,
      data: products
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal server error while fetching products',
      error: error.message
    });
  }
});

// READ - Get a single product by ID
app.get('/products/:id', (req, res) => {
  try {
    const { id } = req.params;
    const product = products.find(p => p._id === id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    res.status(200).json({
      success: true,
      data: product
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal server error while fetching product',
      error: error.message
    });
  }
});

// UPDATE - Update a product by ID
app.put('/products/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { name, price, category } = req.body;

    const productIndex = products.findIndex(p => p._id === id);

    if (productIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    // Update only provided fields
    if (name) products[productIndex].name = name.trim();
    if (price !== undefined) products[productIndex].price = parseFloat(price);
    if (category) products[productIndex].category = category.trim();
    products[productIndex].updatedAt = new Date();

    res.status(200).json({
      success: true,
      message: 'Product updated successfully',
      data: products[productIndex]
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal server error while updating product',
      error: error.message
    });
  }
});

// DELETE - Delete a product by ID
app.delete('/products/:id', (req, res) => {
  try {
    const { id } = req.params;
    const productIndex = products.findIndex(p => p._id === id);

    if (productIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    const deletedProduct = products.splice(productIndex, 1)[0];

    res.status(200).json({
      success: true,
      message: 'Product deleted successfully',
      data: deletedProduct
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal server error while deleting product',
      error: error.message
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Demo Server running on port ${PORT}`);
  console.log(`📱 Demo API available at http://localhost:${PORT}`);
  console.log(`🏥 Health check at http://localhost:${PORT}/health`);
  console.log(`📚 API documentation at http://localhost:${PORT}/`);
  console.log(`\n📊 Initial products loaded: ${products.length}`);
  products.forEach(product => {
    console.log(`   - ${product.name}: $${product.price} (${product.category})`);
  });
});

module.exports = app;
