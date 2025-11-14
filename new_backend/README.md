# Inventra Backend - Express + Drizzle ORM

A modern Express.js backend for the Inventra Inventory Management System using Drizzle ORM with PostgreSQL.

## 🚀 Features

- **Express.js** - Fast, unopinionated web framework
- **Drizzle ORM** - TypeScript-first ORM for PostgreSQL
- **JWT Authentication** - Secure token-based authentication
- **PostgreSQL** - Robust relational database
- **TypeScript** - Type-safe development
- **CORS Enabled** - Cross-origin resource sharing configured
- **RESTful API** - Complete CRUD operations for all entities

## 📋 Prerequisites

- Node.js 18+ or Bun runtime
- PostgreSQL 12+
- npm or yarn or bun

## 🛠️ Installation

1. **Install dependencies:**
   ```bash
   npm install
   # or
   bun install
   ```

2. **Configure environment variables:**
   
   Edit `.env` file with your database credentials:
   ```env
   DATABASE_URL=postgresql://postgres:password@localhost:5432/defaultdb
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   JWT_EXPIRATION=24h
   PORT=8080
   NODE_ENV=development
   CORS_ORIGIN=http://localhost:4200
   ```

3. **Set up the database:**
   
   Make sure PostgreSQL is running and the database exists. The schema should already be migrated using the Flyway migrations from the original backend.

## 🚀 Running the Application

### Development Mode (with auto-reload):
```bash
npm run dev
# or
bun run dev
```

### Production Mode:
```bash
npm start
# or
bun start
```

The server will start on `http://localhost:8080` (or the PORT specified in .env)

## 📚 API Documentation

All endpoints follow the standard response format:
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

### Authentication Endpoints

**POST** `/api/auth/login`
```json
{
  "email": "admin@inventra.com",
  "password": "admin123"
}
```

**GET** `/api/auth/validate` (requires Bearer token)

### Companies Endpoints
- **GET** `/api/companies` - Get all companies
- **GET** `/api/companies/:id` - Get company by ID
- **GET** `/api/companies/search?name=...` - Search companies
- **POST** `/api/companies` - Create company
- **PUT** `/api/companies/:id` - Update company
- **DELETE** `/api/companies/:id` - Delete company

### Warehouses Endpoints
- **GET** `/api/warehouses` - Get all warehouses
- **GET** `/api/warehouses/:id` - Get warehouse by ID
- **GET** `/api/warehouses/company/:companyId` - Get warehouses by company
- **POST** `/api/warehouses` - Create warehouse
- **PUT** `/api/warehouses/:id` - Update warehouse
- **DELETE** `/api/warehouses/:id` - Delete warehouse

### Products Endpoints
- **GET** `/api/products` - Get all products
- **GET** `/api/products/:id` - Get product by ID
- **GET** `/api/products/sku/:sku` - Get product by SKU
- **GET** `/api/products/search?name=...` - Search products
- **POST** `/api/products` - Create product
- **PUT** `/api/products/:id` - Update product
- **DELETE** `/api/products/:id` - Delete product

### Parties Endpoints
- **GET** `/api/parties` - Get all parties
- **GET** `/api/parties/:id` - Get party by ID
- **GET** `/api/parties/type/:type` - Get parties by type (customer/supplier/both)
- **POST** `/api/parties` - Create party
- **PUT** `/api/parties/:id` - Update party
- **DELETE** `/api/parties/:id` - Delete party

### Inventory Endpoints
- **GET** `/api/inventory` - Get all inventory
- **GET** `/api/inventory/product/:productId` - Get inventory by product
- **GET** `/api/inventory/warehouse/:warehouseId` - Get inventory by warehouse
- **GET** `/api/inventory/low-stock` - Get low stock items
- **PUT** `/api/inventory` - Update inventory
- **POST** `/api/inventory/adjust` - Adjust inventory (add/subtract)

## 🔐 Authentication

All endpoints (except `/`, `/health`, and `/api/auth/*`) require JWT authentication.

Include the token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

### Default Users

| Email | Password | Role |
|-------|----------|------|
| admin@inventra.com | admin123 | ADMIN |
| manager@inventra.com | admin123 | MANAGER |
| user@inventra.com | admin123 | USER |

## 🗄️ Database Schema

The application uses the following main tables:
- `users` - User authentication and authorization
- `companies` - Company information
- `warehouses` - Warehouse locations
- `products` - Product catalog
- `parties` - Customers and suppliers
- `inventory` - Current stock levels
- `transactions` - Sales, purchases, returns
- `transaction_items` - Transaction line items
- `inventory_movements` - Audit trail for inventory changes

## 🔧 Drizzle ORM Commands

```bash
# Generate migrations from schema changes
npm run db:generate

# Run migrations
npm run db:migrate

# Open Drizzle Studio (database GUI)
npm run db:studio
```

## 📁 Project Structure

```
new_backend/
├── src/
│   ├── db/
│   │   ├── schema.ts        # Drizzle schema definitions
│   │   └── index.ts         # Database connection
│   ├── routes/
│   │   ├── auth.ts          # Authentication routes
│   │   ├── companies.ts     # Companies CRUD
│   │   ├── warehouses.ts    # Warehouses CRUD
│   │   ├── products.ts      # Products CRUD
│   │   ├── parties.ts       # Parties CRUD
│   │   └── inventory.ts     # Inventory management
│   ├── middleware/
│   │   └── auth.ts          # JWT authentication middleware
│   └── utils/
│       ├── auth.ts          # Auth utilities (JWT, bcrypt)
│       └── response.ts      # Standard API response helpers
├── index.ts                 # Express app entry point
├── drizzle.config.ts        # Drizzle configuration
├── .env                     # Environment variables
├── package.json
├── tsconfig.json
└── README.md
```

## 👥 Authors

- **Vaidant Sharma** (23BKT0016)
- **Adheesh Garg** (23BCT0122)

## 📚 Course

BCSE302L - Database Systems

## 📄 License

Educational Project

