# Product API - User Stories and Tasks

This document contains the user stories and tasks for the Product API and Authentication features.

---

## Epic 1: PRODUCT API

### User Story 1: Active Listing

**As a** customer,
**I want to** view all active products available for purchase,
**So that** I can browse and find items I want to buy.

**Acceptance Criteria:**
- API endpoint returns only products with `status: "active"`
- Response includes product details: id, name, description, price, image, category
- Results are paginated (10 items per page)
- API supports filtering by category
- API supports sorting by price (asc/desc) and date added

**Tasks:**
- [ ] Create Product model/schema in MongoDB with fields: name, description, price, image, category, status, createdAt
- [ ] Add status field with enum ["active", "inactive", "draft"] default "active"
- [ ] Create POST /api/product/ endpoint to create new products
- [ ] Create GET /api/product/ endpoint to list products
- [ ] Implement pagination (page, limit query params)
- [ ] Implement category filter (category query param)
- [ ] Implement sorting (sortBy, sortOrder query params)
- [ ] Add input validation for product creation
- [ ] Write unit tests for product endpoints

---

### User Story 2: Featured Item

**As a** store manager,
**I want to** mark certain products as "featured",
**So that** customers can see special items on the homepage.

**Acceptance Criteria:**
- Products can be marked as featured (boolean flag)
- API endpoint returns featured products
- Maximum of 5 featured products can be set
- Featured products appear first in listings when requested

**Tasks:**
- [ ] Add `isFeatured` boolean field to Product schema
- [ ] Create GET /api/product/featured endpoint
- [ ] Add validation to limit featured products to 5
- [ ] Update GET /api/product/ to support filtering featured items
- [ ] Write unit tests for featured functionality

---

## Epic 2: Authentication

### User Story: Authentication Layer

**As a** user,
**I want to** securely register and login to the platform,
**So that** I can access my account and manage products.

**Acceptance Criteria:**
- Users can register with email and password
- Passwords are hashed before storage (bcrypt)
- Users can login with email and password
- JWT token is returned on successful login
- Protected routes require valid JWT token
- Users can logout (token invalidated on client side)

**Tasks:**
- [ ] Create User model/schema with fields: name, email, password, createdAt
- [ ] Add password hashing middleware (pre-save hook with bcryptjs)
- [ ] Create POST /api/auth/register endpoint
- [ ] Create POST /api/auth/login endpoint
- [ ] Implement JWT token generation on login
- [ ] Create auth middleware to verify JWT tokens
- [ ] Protect product creation endpoint (require auth)
- [ ] Create POST /api/auth/logout endpoint
- [ ] Add input validation for registration (email format, password min 6 chars)
- [ ] Write unit tests for auth endpoints

---

## API Endpoints Summary

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | /api/product/ | Create a new product | Yes |
| GET | /api/product/ | List all active products | No |
| GET | /api/product/featured | List featured products | No |
| POST | /api/auth/register | Register new user | No |
| POST | /api/auth/login | Login user | No |
| POST | /api/auth/logout | Logout user | Yes |

---

## Database Schema

### Product Collection
```javascript
{
  name: String (required),
  description: String,
  price: Number (required),
  image: String,
  category: String,
  status: Enum ["active", "inactive", "draft"],
  isFeatured: Boolean,
  createdAt: Date
}
```

### User Collection
```javascript
{
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  createdAt: Date
}
```

---

## Environment Variables

```
MONGO_URI=mongodb://localhost:27017/wdd2
JWT_SECRET_KEY=your_secret_key
PORT=3000
```
