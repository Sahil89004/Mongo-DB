const axios = require('axios');

const BASE_URL = 'http://localhost:3000';

// Test data
const testProduct = {
  name: 'Test Product',
  price: 99.99,
  category: 'Electronics'
};

const updatedProduct = {
  name: 'Updated Test Product',
  price: 149.99,
  category: 'Accessories'
};

// Helper function to make API calls
const apiCall = async (method, endpoint, data = null) => {
  try {
    const config = {
      method,
      url: `${BASE_URL}${endpoint}`,
      headers: {
        'Content-Type': 'application/json'
      }
    };
    
    if (data) {
      config.data = data;
    }
    
    const response = await axios(config);
    return response.data;
  } catch (error) {
    if (error.response) {
      return error.response.data;
    }
    throw error;
  }
};

// Test functions
const testCreateProduct = async () => {
  console.log('\n🧪 Testing CREATE operation...');
  const result = await apiCall('POST', '/products', testProduct);
  console.log('Result:', JSON.stringify(result, null, 2));
  return result.data?._id;
};

const testGetAllProducts = async () => {
  console.log('\n🧪 Testing READ ALL operation...');
  const result = await apiCall('GET', '/products');
  console.log('Result:', JSON.stringify(result, null, 2));
  return result.data;
};

const testGetProductById = async (productId) => {
  console.log('\n🧪 Testing READ BY ID operation...');
  const result = await apiCall('GET', `/products/${productId}`);
  console.log('Result:', JSON.stringify(result, null, 2));
  return result.data;
};

const testUpdateProduct = async (productId) => {
  console.log('\n🧪 Testing UPDATE operation...');
  const result = await apiCall('PUT', `/products/${productId}`, updatedProduct);
  console.log('Result:', JSON.stringify(result, null, 2));
  return result.data;
};

const testDeleteProduct = async (productId) => {
  console.log('\n🧪 Testing DELETE operation...');
  const result = await apiCall('DELETE', `/products/${productId}`);
  console.log('Result:', JSON.stringify(result, null, 2));
  return result;
};

const testGetProductsByCategory = async () => {
  console.log('\n🧪 Testing GET BY CATEGORY operation...');
  const result = await apiCall('GET', '/products/category/Electronics');
  console.log('Result:', JSON.stringify(result, null, 2));
  return result.data;
};

const testGetProductsByPriceRange = async () => {
  console.log('\n🧪 Testing GET BY PRICE RANGE operation...');
  const result = await apiCall('GET', '/products/price/50/200');
  console.log('Result:', JSON.stringify(result, null, 2));
  return result.data;
};

const testErrorHandling = async () => {
  console.log('\n🧪 Testing ERROR HANDLING...');
  
  // Test invalid product ID
  console.log('Testing invalid product ID:');
  const invalidIdResult = await apiCall('GET', '/products/invalid-id');
  console.log('Result:', JSON.stringify(invalidIdResult, null, 2));
  
  // Test missing required fields
  console.log('\nTesting missing required fields:');
  const missingFieldsResult = await apiCall('POST', '/products', { name: 'Test' });
  console.log('Result:', JSON.stringify(missingFieldsResult, null, 2));
  
  // Test invalid price
  console.log('\nTesting invalid price:');
  const invalidPriceResult = await apiCall('POST', '/products', {
    name: 'Test',
    price: -10,
    category: 'Electronics'
  });
  console.log('Result:', JSON.stringify(invalidPriceResult, null, 2));
};

// Main test runner
const runTests = async () => {
  console.log('🚀 Starting CRUD API Tests...');
  console.log('='.repeat(50));
  
  try {
    // Test server health
    console.log('\n🏥 Testing server health...');
    const healthResult = await apiCall('GET', '/health');
    console.log('Health check:', JSON.stringify(healthResult, null, 2));
    
    if (!healthResult.success) {
      throw new Error('Server is not healthy');
    }
    
    // Run CRUD tests
    const productId = await testCreateProduct();
    
    if (productId) {
      await testGetProductById(productId);
      await testUpdateProduct(productId);
      await testGetProductById(productId); // Verify update
      await testDeleteProduct(productId);
    }
    
    await testGetAllProducts();
    await testGetProductsByCategory();
    await testGetProductsByPriceRange();
    await testErrorHandling();
    
    console.log('\n✅ All tests completed successfully!');
    
  } catch (error) {
    console.error('\n❌ Test failed:', error.message);
  }
};

// Run tests if this file is executed directly
if (require.main === module) {
  runTests();
}

module.exports = {
  testCreateProduct,
  testGetAllProducts,
  testGetProductById,
  testUpdateProduct,
  testDeleteProduct,
  testGetProductsByCategory,
  testGetProductsByPriceRange,
  testErrorHandling
};
