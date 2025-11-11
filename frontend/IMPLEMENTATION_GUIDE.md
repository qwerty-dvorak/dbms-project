# Inventra Angular Frontend - Implementation Guide

## Overview
Complete Angular 19 frontend implementation for the Inventra Inventory Management System, fully integrated with the backend Spring Boot API.

## What's Been Created

### 📁 Models (TypeScript Interfaces)
- `api-response.model.ts` - Generic API response wrapper
- `auth.model.ts` - Authentication (Login, Register, User)
- `company.model.ts` - Company entity
- `warehouse.model.ts` - Warehouse entity
- `party.model.ts` - Customer/Supplier entity
- `product.model.ts` - Product entity
- `inventory.model.ts` - Inventory tracking
- `transaction.model.ts` - Transaction records

### 🔧 Services (API Integration)
- `auth.service.ts` - Authentication & JWT management
- `company.service.ts` - Company CRUD operations
- `warehouse.service.ts` - Warehouse CRUD operations
- `party.service.ts` - Party CRUD operations
- `product.service.ts` - Product CRUD operations
- `inventory.service.ts` - Inventory operations

### 🎨 Components
1. **Authentication**
   - `login/` - User login with form validation
   - `register/` - User registration

2. **Dashboard Layout**
   - `dashboard/` - Main layout with sidebar navigation
   - `home/` - Dashboard home with statistics

3. **Entity Management**
   - `companies/` - Full CRUD for companies
   - `products/` - Full CRUD for products
   - `parties/` - View parties (customers/suppliers)
   - `warehouses/` - View warehouses
   - `inventory/` - View inventory with low-stock filter

### 🛡️ Security
- `auth.guard.ts` - Route protection
- `auth.interceptor.ts` - Automatic JWT token injection

### 🗺️ Routing
Complete routing setup with:
- Public routes (login, register)
- Protected routes (dashboard and all management pages)
- Nested routes under dashboard
- Redirect to login if not authenticated

## Features Implemented

### ✅ Authentication
- User registration with validation
- Login with email/password
- JWT token storage in localStorage
- Automatic token injection in API requests
- Protected routes with auth guard
- Logout functionality

### ✅ Dashboard
- Responsive sidebar navigation
- User info display
- Collapsible sidebar
- Clean, modern UI

### ✅ Home/Statistics
- Total inventory count
- Low stock item count
- Quick action cards

### ✅ Company Management
- List all companies
- Add new company
- Edit company
- Delete company (with confirmation)
- Search/filter companies

### ✅ Product Management
- List all products
- Add new product with full details
- Edit product
- Delete product
- Search/filter products
- Price, SKU, and reorder level management

### ✅ Inventory
- View all inventory items
- Filter by low stock
- Display product and warehouse names
- Visual indication of low stock items

### ✅ Parties & Warehouses
- View customers and suppliers
- View warehouse information
- Badge indicators for party types

## Design Features

### 🎨 UI/UX
- Modern gradient design
- Responsive layout
- Smooth transitions and hover effects
- Clean table layouts
- Form validation with error messages
- Success/error feedback

### 🎯 Code Quality
- Standalone components (Angular 19)
- TypeScript strict mode
- Reactive forms
- Proper error handling
- Clean code structure
- Reusable styles

## API Endpoints Used

```
Authentication:
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/validate

Companies:
GET    /api/companies
GET    /api/companies/{id}
POST   /api/companies
PUT    /api/companies/{id}
DELETE /api/companies/{id}
GET    /api/companies/search?name=

Products:
GET    /api/products
GET    /api/products/{id}
GET    /api/products/sku/{sku}
POST   /api/products
PUT    /api/products/{id}
DELETE /api/products/{id}

Inventory:
GET /api/inventory
GET /api/inventory/product/{productId}
GET /api/inventory/warehouse/{warehouseId}
GET /api/inventory/low-stock
PUT /api/inventory

Warehouses:
GET /api/warehouses
GET /api/warehouses/{id}
GET /api/warehouses/company/{companyId}

Parties:
GET /api/parties
GET /api/parties/{id}
GET /api/parties/type/{type}
```

## Running the Application

### Prerequisites
```bash
Node.js 18+
npm or yarn
Backend running on http://localhost:8080
```

### Installation & Start
```bash
cd frontend
npm install
ng serve
```

Access at: `http://localhost:4200`

### Default Flow
1. Navigate to `http://localhost:4200` → redirects to `/login`
2. Register a new user at `/register`
3. Login with credentials
4. Redirects to `/dashboard/home`
5. Navigate using sidebar to manage entities

## File Structure
```
frontend/src/app/
├── components/
│   ├── login/
│   │   ├── login.component.ts
│   │   ├── login.component.html
│   │   └── login.component.scss
│   ├── register/
│   ├── dashboard/
│   ├── home/
│   ├── companies/
│   ├── products/
│   ├── parties/
│   ├── warehouses/
│   └── inventory/
├── models/
│   ├── api-response.model.ts
│   ├── auth.model.ts
│   ├── company.model.ts
│   ├── warehouse.model.ts
│   ├── party.model.ts
│   ├── product.model.ts
│   ├── inventory.model.ts
│   └── transaction.model.ts
├── services/
│   ├── auth.service.ts
│   ├── company.service.ts
│   ├── warehouse.service.ts
│   ├── party.service.ts
│   ├── product.service.ts
│   └── inventory.service.ts
├── guards/
│   └── auth.guard.ts
├── interceptors/
│   └── auth.interceptor.ts
├── app.config.ts
├── app.routes.ts
├── app.ts
├── app.html
└── app.scss
```

## Color Scheme
- Primary: `#667eea` (Purple-blue)
- Secondary: `#764ba2` (Purple)
- Success: `#27ae60`
- Warning: `#f39c12`
- Danger: `#e74c3c`
- Dark: `#2c3e50`
- Light: `#f5f6fa`

## Next Steps (Optional Enhancements)

1. **Transaction Management**
   - Add transaction creation UI
   - Transaction history view
   - Transaction details page

2. **Enhanced Features**
   - Pagination for large datasets
   - Advanced filtering and sorting
   - Export to CSV/PDF
   - Dashboard charts and graphs
   - Real-time notifications

3. **User Management**
   - User profile page
   - Password change
   - Role-based access control UI

4. **Advanced Inventory**
   - Inventory movement tracking
   - Transfer between warehouses
   - Batch operations

## Notes
- All components use standalone architecture (Angular 19+)
- HTTP interceptor automatically adds JWT to all requests
- LocalStorage used for token persistence
- Form validation on all inputs
- Responsive design (mobile-friendly)
- Clean, maintainable code structure

## Authors
- Vaidant Sharma (23BKT0016)
- Adheesh Garg (23BCT0122)

---
**Course**: BCSE302L - Database Systems  
**Project**: Inventra - Inventory Management System
