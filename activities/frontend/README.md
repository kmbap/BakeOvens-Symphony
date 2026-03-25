# BakeOven's Symphony - Frontend

A React + Vite frontend application for the BakeOven's Symphony bakery management system.

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn

## Installation

1. Navigate to the frontend directory:

```bash
cd activities/frontend
```

2. Install dependencies:

```bash
npm install
```

## Configuration

### Environment Variables

Create a `.env` file in the `activities/frontend` directory:

```env
VITE_API_URL=http://localhost:3000/api
```

### API Connection

The frontend communicates with the backend API at `http://localhost:3000/api` by default. Ensure the backend server is running before starting the frontend.

## Development

### Running the Development Server

```bash
npm run dev
```

This starts the Vite development server. Open http://localhost:5173 in your browser to view the application.

### Building for Production

```bash
npm run build
```

The production build will be generated in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## Linting

Run ESLint to check for code quality issues:

```bash
npm run lint
```

## Project Structure

```
src/
├── assets/           # Static assets (images, fonts)
├── components/       # Reusable React components
│   ├── auth/        # Authentication components
│   ├── cart/        # Shopping cart components
│   ├── landing/     # Landing page components
│   ├── product/     # Product-related components
│   └── *.jsx        # Shared UI components
├── contexts/        # React contexts (Auth, Cart, Product)
├── pages/           # Page-level components
├── services/        # API service functions
├── App.jsx          # Main App component
└── main.jsx         # Entry point
```

## Features

- User authentication (login/register)
- Product browsing with categories
- Shopping cart functionality
- Admin inventory management
- Featured products and collections
- Order management

## Technologies

- React 19
- Vite
- React Router DOM
- React Context API
- CSS Variables for theming
