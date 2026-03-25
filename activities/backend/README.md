# BakeOven's Symphony - Backend

An Express.js backend API for the BakeOven's Symphony bakery management system.

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or cloud instance)

## Installation

1. Navigate to the backend directory:

```bash
cd activities/backend
```

2. Install dependencies:

```bash
npm install
```

## Configuration

### Environment Variables

Create a `.env` file in the `activities/backend` directory:

```env
MONGO_URI=mongodb://localhost:27017/wdd2
JWT_SECRET_KEY=your_secret_key_here
PORT=3000
```

| Variable         | Description                         |
| ---------------- | ----------------------------------- |
| `MONGO_URI`      | MongoDB connection string           |
| `JWT_SECRET_KEY` | Secret key for JWT token generation |
| `PORT`           | Server port (default: 3000)         |

## Development

### Running the Development Server

```bash
npm run dev
```

This starts the server with nodemon for auto-restart on file changes.

### Seeding Products

```bash
npm run seed
```

Populates the database with sample product data.

## API Endpoints

### Authentication

| Method | Endpoint             | Description         |
| ------ | -------------------- | ------------------- |
| POST   | `/api/auth/register` | Register a new user |
| POST   | `/api/auth/login`    | Login user          |
| POST   | `/api/auth/logout`   | Logout user         |

### Products

| Method | Endpoint                | Description                        |
| ------ | ----------------------- | ---------------------------------- |
| GET    | `/api/product/`         | Get all products (with pagination) |
| GET    | `/api/product/featured` | Get featured products              |
| POST   | `/api/product/`         | Create product (Admin)             |
| PUT    | `/api/product/:id`      | Update product (Admin)             |
| DELETE | `/api/product/:id`      | Delete product (Admin)             |

### Orders

| Method | Endpoint      | Description      |
| ------ | ------------- | ---------------- |
| GET    | `/api/order/` | Get all orders   |
| POST   | `/api/order/` | Create new order |

## Project Structure

```
backend/
├── config/          # Database configuration
├── controllers/     # Route handlers
├── middleware/      # Express middleware
├── models/          # Mongoose models
├── routes/         # Express routers
└── index.js         # Entry point
```

## Models

### User

- `username` - String (required, unique)
- `email` - String (required, unique)
- `password` - String (hashed)
- `role` - String (enum: "User", "Admin")

### Product

- `name` - String (required)
- `description` - String
- `price` - Number (required)
- `stock` - Number
- `image` - String (URL)
- `category` - String (enum: "Bread", "Cakes", "Pastries", "Cookies")
- `status` - String (enum: "Active", "Inactive", "Draft")
- `isFeatured` - Boolean

### Order

- `user` - ObjectId (ref: User)
- `products` - Array of objects (product, quantity)
- `totalAmount` - Number
- `status` - String

## Technologies

- Express.js
- MongoDB / Mongoose
- JWT (JSON Web Tokens)
- bcryptjs (password hashing)
- CORS
