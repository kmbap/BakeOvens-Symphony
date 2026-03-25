# BakeOven's Symphony

A full-stack MERN (MongoDB, Express, React, Node.js) web application for bakery product management.

## Project Structure

```
CS221-1_Abadier/
├── activities/
│   ├── frontend/    # React + Vite frontend
│   └── backend/     # Express.js backend API
├── docs/            # Documentation
└── .opencode/       # Agent configurations
```

## Quick Start

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or cloud instance)

### Backend Setup

1. Navigate to backend directory:

```bash
cd activities/backend
```

2. Install dependencies:

```bash
npm install
```

3. Create `.env` file:

```env
MONGO_URI=mongodb://localhost:27017/wdd2
JWT_SECRET_KEY=your_secret_key_here
PORT=3000
```

4. Start the backend server:

```bash
npm run dev
```

The backend will run at http://localhost:3000

### Frontend Setup

1. Navigate to frontend directory:

```bash
cd activities/frontend
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

The frontend will run at http://localhost:5173

### (Optional) Seed Products

```bash
cd activities/backend
npm run seed
```

## Features

### Customer Features
- Browse products by category
- Add products to cart
- Place orders
- View order history

### Admin Features
- Manage product inventory (CRUD)
- Mark products as featured
- View all orders
- Update order status

## Tech Stack

### Frontend
- React 19
- Vite
- React Router DOM
- React Context API

### Backend
- Express.js
- MongoDB / Mongoose
- JWT Authentication
- bcryptjs

## API Documentation

See `activities/backend/README.md` for detailed API endpoints.

## License

ISC
