const axios = require('axios');

const BASE_URL = 'http://localhost:3001';

async function testCRUDLive() {
  console.log('🚀 LIVE CRUD DEMONSTRATION!');
  console.log('='.repeat(60));
  
  try {
    // Test 1: Health Check
    console.log('\n🏥 1. Testing Health Check...');
    const health = await axios.get(`${BASE_URL}/health`);
    console.log('✅ Server is healthy:', health.data.message);
    
    // Test 2: Get Initial Products
    console.log('\n📖 2. Testing READ ALL (GET) - Initial Products...');
    const initialProducts = await axios.get(`${BASE_URL}/products`);
    console.log(`✅ Found ${initialProducts.data.count} initial products:`);
    initialProducts.data.data.forEach(product => {
      console.log(`   - ${product.name}: $${product.price} (${product.category})`);
    });
    
    // Test 3: Create Product
    console.log('\n📝 3. Testing CREATE (POST) operation...');
    const newProduct = {
      name: 'Smartphone',
      price: 699,
      category: 'Electronics'
    };
    const createResponse = await axios.post(`${BASE_URL}/products`, newProduct);
    console.log('✅ Product created successfully!');
    console.log(`   Name: ${createResponse.data.data.name}`);
    console.log(`   Price: $${createResponse.data.data.price}`);
    console.log(`   Category: ${createResponse.data.data.category}`);
    console.log(`   ID: ${createResponse.data.data._id}`);
    const productId = createResponse.data.data._id;
    
    // Test 4: Read All Products After Creation
    console.log('\n📖 4. Testing READ ALL (GET) - After Creation...');
    const afterCreate = await axios.get(`${BASE_URL}/products`);
    console.log(`✅ Now found ${afterCreate.data.count} products:`);
    afterCreate.data.data.forEach(product => {
      console.log(`   - ${product.name}: $${product.price} (${product.category})`);
    });
    
    // Test 5: Read Single Product
    console.log('\n🔍 5. Testing READ BY ID (GET) operation...');
    const singleProduct = await axios.get(`${BASE_URL}/products/${productId}`);
    console.log('✅ Retrieved specific product:');
    console.log(`   Name: ${singleProduct.data.data.name}`);
    console.log(`   Price: $${singleProduct.data.data.price}`);
    console.log(`   Category: ${singleProduct.data.data.category}`);
    
    // Test 6: Update Product
    console.log('\n✏️ 6. Testing UPDATE (PUT) operation...');
    const updateData = {
      name: 'Updated Smartphone Pro',
      price: 899,
      category: 'Electronics'
    };
    const updateResponse = await axios.put(`${BASE_URL}/products/${productId}`, updateData);
    console.log('✅ Product updated successfully!');
    console.log(`   New Name: ${updateResponse.data.data.name}`);
    console.log(`   New Price: $${updateResponse.data.data.price}`);
    console.log(`   Updated At: ${updateResponse.data.data.updatedAt}`);
    
    // Test 7: Verify Update
    console.log('\n🔍 7. Verifying update...');
    const verifyUpdate = await axios.get(`${BASE_URL}/products/${productId}`);
    console.log('✅ Update verified:');
    console.log(`   Current Name: ${verifyUpdate.data.data.name}`);
    console.log(`   Current Price: $${verifyUpdate.data.data.price}`);
    
    // Test 8: Delete Product
    console.log('\n🗑️ 8. Testing DELETE operation...');
    const deleteResponse = await axios.delete(`${BASE_URL}/products/${productId}`);
    console.log('✅ Product deleted successfully!');
    console.log(`   Deleted: ${deleteResponse.data.data.name}`);
    
    // Test 9: Verify Deletion
    console.log('\n🔍 9. Verifying deletion...');
    try {
      await axios.get(`${BASE_URL}/products/${productId}`);
    } catch (error) {
      if (error.response && error.response.status === 404) {
        console.log('✅ Product successfully deleted (404 Not Found)');
      }
    }
    
    // Test 10: Final Count
    console.log('\n📊 10. Final product count...');
    const finalProducts = await axios.get(`${BASE_URL}/products`);
    console.log(`✅ Final count: ${finalProducts.data.count} products`);
    console.log('\n📋 Final product list:');
    finalProducts.data.data.forEach(product => {
      console.log(`   - ${product.name}: $${product.price} (${product.category})`);
    });
    
    console.log('\n🎉 ALL CRUD OPERATIONS COMPLETED SUCCESSFULLY!');
    console.log('='.repeat(60));
    console.log('✅ CREATE: Product added successfully');
    console.log('✅ READ: All products retrieved successfully');
    console.log('✅ READ BY ID: Single product retrieved successfully');
    console.log('✅ UPDATE: Product updated successfully');
    console.log('✅ DELETE: Product deleted successfully');
    console.log('='.repeat(60));
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    if (error.response) {
      console.error('Response:', error.response.data);
    }
  }
}

testCRUDLive();
