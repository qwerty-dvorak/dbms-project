# Component Architecture

## Application Flow

```
┌─────────────────────────────────────────────────────────┐
│                     App Component                        │
│                   (Router Outlet)                        │
└─────────────────────────────────────────────────────────┘
                            │
                            ├─── Public Routes
                            │    │
                            │    ├─── Login Component
                            │    │    • Email/Password form
                            │    │    • JWT token storage
                            │    │    • Redirect to dashboard
                            │    │
                            │    └─── Register Component
                            │         • User registration form
                            │         • Navigate to login on success
                            │
                            └─── Protected Routes (Auth Guard)
                                 │
                                 └─── Dashboard Component
                                      ├─── Sidebar Navigation
                                      ├─── Top Header (User info, Logout)
                                      │
                                      └─── Router Outlet (Children)
                                           │
                                           ├─── Home Component
                                           │    • Statistics cards
                                           │    • Quick actions
                                           │
                                           ├─── Companies Component
                                           │    • CRUD operations
                                           │    • Search/Filter
                                           │    • Reactive forms
                                           │
                                           ├─── Products Component
                                           │    • CRUD operations
                                           │    • SKU, price, inventory
                                           │    • Search/Filter
                                           │
                                           ├─── Parties Component
                                           │    • List customers/suppliers
                                           │    • Type badges
                                           │
                                           ├─── Warehouses Component
                                           │    • List warehouses
                                           │    • Company association
                                           │
                                           └─── Inventory Component
                                                • View stock levels
                                                • Low stock filter
                                                • Product/Warehouse info
```

## Service Layer

```
┌──────────────────────────────────────────────────────────┐
│                   HTTP Interceptor                        │
│              (Automatic JWT Injection)                    │
└──────────────────────────────────────────────────────────┘
                            │
                            ├─── Auth Service
                            │    • login()
                            │    • register()
                            │    • validateToken()
                            │    • saveToken()
                            │    • logout()
                            │
                            ├─── Company Service
                            │    • getAllCompanies()
                            │    • getCompanyById(id)
                            │    • createCompany(company)
                            │    • updateCompany(id, company)
                            │    • deleteCompany(id)
                            │
                            ├─── Product Service
                            │    • getAllProducts()
                            │    • getProductById(id)
                            │    • getProductBySku(sku)
                            │    • createProduct(product)
                            │    • updateProduct(id, product)
                            │    • deleteProduct(id)
                            │
                            ├─── Inventory Service
                            │    • getAllInventory()
                            │    • getInventoryByProduct(id)
                            │    • getInventoryByWarehouse(id)
                            │    • getLowStockItems()
                            │    • updateInventory(inventory)
                            │
                            ├─── Warehouse Service
                            │    • getAllWarehouses()
                            │    • getWarehouseById(id)
                            │    • getWarehousesByCompany(companyId)
                            │
                            └─── Party Service
                                 • getAllParties()
                                 • getPartyById(id)
                                 • getPartiesByType(type)
```

## Data Flow

```
User Action → Component → Service → HTTP Request
                  ↑                      ↓
                  └──── Observable ──────┘
                         (Response)
```

### Example: Creating a Company

```typescript
1. User fills form in CompaniesComponent
2. User clicks "Create" button
3. Component calls: companyService.createCompany(data)
4. Service makes: POST /api/companies
5. Interceptor adds: Authorization: Bearer <token>
6. Backend processes request
7. Response returns to service
8. Service returns Observable
9. Component subscribes and updates UI
10. Success message shown, form reset, list refreshed
```

## Route Protection

```
┌─────────────────────┐
│   User navigates    │
│   to /dashboard     │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│   Auth Guard        │
│   checks token      │
└──────────┬──────────┘
           │
     ┌─────┴─────┐
     │           │
   YES          NO
     │           │
     ▼           ▼
┌─────────┐  ┌──────────────┐
│ Allow   │  │ Redirect to  │
│ Access  │  │ /login       │
└─────────┘  └──────────────┘
```

## State Management

### Local Storage
- `auth_token` - JWT token
- `user_info` - User details (username, email, role)

### Component State
- Form states (Reactive Forms)
- Loading states
- Error messages
- List data (companies, products, etc.)

## Styling Architecture

```
styles.scss (Global)
    │
    ├─── Reset & Base styles
    ├─── Utility classes
    └─── Scrollbar styling
         │
         └─── Component-specific styles (SCSS)
              │
              ├─── login.component.scss
              ├─── dashboard.component.scss
              ├─── companies.component.scss
              └─── ... (other components)
```

## Key Features

### 🔐 Authentication
- JWT-based authentication
- Token stored in localStorage
- Automatic token injection via interceptor
- Protected routes with auth guard

### 📊 Data Management
- RESTful API integration
- Reactive forms for data entry
- Real-time validation
- CRUD operations on all entities

### 🎨 User Interface
- Responsive design
- Modern gradient theme
- Smooth animations
- Loading states
- Error handling

### 🔍 Search & Filter
- Client-side search in lists
- Filter by various criteria
- Low stock filtering

## TypeScript Models Hierarchy

```
ApiResponse<T>
    │
    ├─── data: T
    ├─── success: boolean
    └─── message: string

Models:
├─── Company
├─── Warehouse (references Company)
├─── Product
├─── Party (Customer/Supplier)
├─── Inventory (references Product & Warehouse)
├─── Transaction (references Party)
├─── TransactionItem (references Product & Transaction)
├─── User
├─── LoginRequest
├─── RegisterRequest
└─── LoginResponse
```
