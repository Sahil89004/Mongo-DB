# Product CRUD API

A Node.js application that demonstrates CRUD operations for a Product database using Mongoose and MongoDB.

## Features

- Create new products
- Retrieve all products
- Update products by ID
- Delete products by ID
- Data validation and error handling
- MongoDB integration with Mongoose

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the root directory:
```
MONGODB_URI=mongodb://localhost:27017/productdb
PORT=3000
```

3. Start the server:
```bash
npm start
```

For development with auto-restart:
```bash
npm run dev
```

## API Endpoints

- `POST /products` - Create a new product
- `GET /products` - Get all products
- `PUT /products/:id` - Update a product by ID
- `DELETE /products/:id` - Delete a product by ID

## Product Schema

```javascript
{
  name: String (required),
  price: Number (required),
  category: String (required)
}
```
