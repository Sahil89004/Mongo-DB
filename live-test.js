const axios = require('axios');

const BASE_URL = 'http://localhost:3000';

async function testCRUD() {
  console.log('🚀 Testing CRUD Operations Live!');
  console.log('='.repeat(50));
  
  try {
    // Test 1: Health Check
    console.log('\n🏥 1. Testing Health Check...');
    const health = await axios.get(`${BASE_URL}/health`);
    console.log('✅ Server is healthy:', health.data.message);
    
    // Test 2: Create Product
    console.log('\n📝 2. Testing CREATE (POST) operation...');
    const newProduct = {
      name: 'Smartphone',
      price: 699,
      category: 'Electronics'
    };
    const createResponse = await axios.post(`${BASE_URL}/products`, newProduct);
    console.log('✅ Product created:', createResponse.data.data.name);
    const productId = createResponse.data.data._id;
    
    // Test 3: Read All Products
    console.log('\n📖 3. Testing READ ALL (GET) operation...');
    const allProducts = await axios.get(`${BASE_URL}/products`);
    console.log(`✅ Found ${allProducts.data.count} products`);
    allProducts.data.data.forEach(product => {
      console.log(`   - ${product.name}: $${product.price} (${product.category})`);
    });
    
    // Test 4: Read Single Product
    console.log('\n🔍 4. Testing READ BY ID (GET) operation...');
    const singleProduct = await axios.get(`${BASE_URL}/products/${productId}`);
    console.log('✅ Retrieved product:', singleProduct.data.data.name);
    
    // Test 5: Update Product
    console.log('\n✏️ 5. Testing UPDATE (PUT) operation...');
    const updateData = {
      name: 'Updated Smartphone',
      price: 799,
      category: 'Electronics'
    };
    const updateResponse = await axios.put(`${BASE_URL}/products/${productId}`, updateData);
    console.log('✅ Product updated:', updateResponse.data.data.name);
    
    // Test 6: Delete Product
    console.log('\n🗑️ 6. Testing DELETE operation...');
    const deleteResponse = await axios.delete(`${BASE_URL}/products/${productId}`);
    console.log('✅ Product deleted:', deleteResponse.data.data.name);
    
    // Test 7: Verify Deletion
    console.log('\n🔍 7. Verifying deletion...');
    try {
      await axios.get(`${BASE_URL}/products/${productId}`);
    } catch (error) {
      if (error.response && error.response.status === 404) {
        console.log('✅ Product successfully deleted (404 Not Found)');
      }
    }
    
    console.log('\n🎉 All CRUD operations completed successfully!');
    console.log('\n📊 Final product count:');
    const finalProducts = await axios.get(`${BASE_URL}/products`);
    console.log(`   Total products: ${finalProducts.data.count}`);
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    if (error.response) {
      console.error('Response:', error.response.data);
    }
  }
}

testCRUD();
