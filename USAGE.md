# Product CRUD API - Usage Guide

This guide demonstrates how to use the Product CRUD API with examples for each operation.

## Prerequisites

1. **MongoDB**: Make sure MongoDB is running on your system
2. **Node.js**: Version 14 or higher
3. **Dependencies**: Run `npm install` to install all required packages

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment:**
   - Copy `config.env` and update the MongoDB URI if needed
   - Default MongoDB URI: `mongodb://localhost:27017/productdb`

3. **Seed the database (optional):**
   ```bash
   npm run seed
   ```

4. **Start the server:**
   ```bash
   npm start
   ```
   
   For development with auto-restart:
   ```bash
   npm run dev
   ```

5. **Test the API:**
   ```bash
   npm test
   ```

## API Endpoints

### Base URL
```
http://localhost:3000
```

### 1. Create Product (POST /products)

**Request:**
```bash
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Smartphone",
    "price": 699,
    "category": "Electronics"
  }'
```

**Response:**
```json
{
  "success": true,
  "message": "Product created successfully",
  "data": {
    "_id": "686f63eb90ac2728b3f11082",
    "name": "Smartphone",
    "price": 699,
    "category": "Electronics",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

### 2. Get All Products (GET /products)

**Request:**
```bash
curl http://localhost:3000/products
```

**Response:**
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "_id": "686f5c105b7e1b4605d09e60",
      "name": "Laptop",
      "price": 1200,
      "category": "Electronics",
      "createdAt": "2024-01-15T10:25:00.000Z",
      "updatedAt": "2024-01-15T10:25:00.000Z"
    },
    {
      "_id": "686f5c105b7e1b4605d09e61",
      "name": "Wireless Mouse",
      "price": 25,
      "category": "Accessories",
      "createdAt": "2024-01-15T10:26:00.000Z",
      "updatedAt": "2024-01-15T10:26:00.000Z"
    },
    {
      "_id": "686f5c105b7e1b4605d09e62",
      "name": "Notebook",
      "price": 5,
      "category": "Stationery",
      "createdAt": "2024-01-15T10:27:00.000Z",
      "updatedAt": "2024-01-15T10:27:00.000Z"
    }
  ]
}
```

### 3. Get Product by ID (GET /products/:id)

**Request:**
```bash
curl http://localhost:3000/products/686f5c105b7e1b4605d09e60
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "686f5c105b7e1b4605d09e60",
    "name": "Laptop",
    "price": 1200,
    "category": "Electronics",
    "createdAt": "2024-01-15T10:25:00.000Z",
    "updatedAt": "2024-01-15T10:25:00.000Z"
  }
}
```

### 4. Update Product (PUT /products/:id)

**Request:**
```bash
curl -X PUT http://localhost:3000/products/686f5c105b7e1b4605d09e60 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Gaming Laptop",
    "price": 1500,
    "category": "Electronics"
  }'
```

**Response:**
```json
{
  "success": true,
  "message": "Product updated successfully",
  "data": {
    "_id": "686f5c105b7e1b4605d09e60",
    "name": "Gaming Laptop",
    "price": 1500,
    "category": "Electronics",
    "createdAt": "2024-01-15T10:25:00.000Z",
    "updatedAt": "2024-01-15T10:35:00.000Z"
  }
}
```

### 5. Delete Product (DELETE /products/:id)

**Request:**
```bash
curl -X DELETE http://localhost:3000/products/686f5c105b7e1b4605d09e60
```

**Response:**
```json
{
  "success": true,
  "message": "Product deleted successfully",
  "data": {
    "_id": "686f5c105b7e1b4605d09e60",
    "name": "Gaming Laptop",
    "price": 1500,
    "category": "Electronics",
    "createdAt": "2024-01-15T10:25:00.000Z",
    "updatedAt": "2024-01-15T10:35:00.000Z"
  }
}
```

## Additional Features

### Query Parameters for GET /products

- **Filter by category:** `GET /products?category=Electronics`
- **Filter by price range:** `GET /products?minPrice=100&maxPrice=500`
- **Sort results:** `GET /products?sortBy=price&sortOrder=asc`

### Get Products by Category

**Request:**
```bash
curl http://localhost:3000/products/category/Electronics
```

### Get Products by Price Range

**Request:**
```bash
curl http://localhost:3000/products/price/50/200
```

## Error Handling

The API includes comprehensive error handling:

### Validation Errors
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    "Product name is required",
    "Price must be a positive number"
  ]
}
```

### Not Found Errors
```json
{
  "success": false,
  "message": "Product not found"
}
```

### Invalid ID Format
```json
{
  "success": false,
  "message": "Invalid product ID format"
}
```

## Product Schema

```javascript
{
  name: String (required, 2-100 characters),
  price: Number (required, >= 0),
  category: String (required, enum: Electronics, Clothing, Books, Home, Sports, Accessories, Stationery, Other)
}
```

## Testing with Postman/Insomnia

1. Import the API endpoints into your API client
2. Use the examples above as request templates
3. Test all CRUD operations
4. Verify error handling with invalid data

## Database Operations

The application uses Mongoose for MongoDB operations:

- **Create:** `Product.create()` or `new Product().save()`
- **Read:** `Product.find()`, `Product.findById()`
- **Update:** `Product.findByIdAndUpdate()`
- **Delete:** `Product.findByIdAndDelete()`

## Security Features

- Input validation and sanitization
- MongoDB injection protection
- CORS enabled for cross-origin requests
- Error message sanitization in production
- Graceful error handling

## Performance Features

- Database indexing on name and category fields
- Query optimization with selective field updates
- Connection pooling and graceful shutdown
- Request logging for debugging
