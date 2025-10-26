const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config({ path: './config.env' });

// Sample products data
const sampleProducts = [
  {
    name: 'Laptop',
    price: 1200,
    category: 'Electronics'
  },
  {
    name: 'Wireless Mouse',
    price: 25,
    category: 'Accessories'
  },
  {
    name: 'Notebook',
    price: 5,
    category: 'Stationery'
  },
  {
    name: 'Smartphone',
    price: 699,
    category: 'Electronics'
  },
  {
    name: 'Coffee Mug',
    price: 12,
    category: 'Home'
  },
  {
    name: 'Running Shoes',
    price: 89,
    category: 'Sports'
  },
  {
    name: 'Programming Book',
    price: 45,
    category: 'Books'
  },
  {
    name: 'T-Shirt',
    price: 19,
    category: 'Clothing'
  }
];

// Function to seed the database
const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Insert sample products
    const products = await Product.insertMany(sampleProducts);
    console.log(`Inserted ${products.length} sample products`);

    // Display inserted products
    console.log('\nSample products inserted:');
    products.forEach(product => {
      console.log(`- ${product.name} - $${product.price} (${product.category})`);
    });

    console.log('\n✅ Database seeded successfully!');
    
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    // Close connection
    await mongoose.connection.close();
    console.log('Database connection closed');
    process.exit(0);
  }
};

// Run the seeder
seedDatabase();
