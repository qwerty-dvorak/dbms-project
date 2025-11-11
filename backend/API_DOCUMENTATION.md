# Inventra API Documentation

## Overview
Inventra is a comprehensive Inventory Management System built with Spring Boot and Kotlin. It provides a RESTful API for managing companies, warehouses, products, parties (customers/suppliers), inventory, and transactions.

## Features
- ✅ JWT-based Authentication
- ✅ CRUD operations for all entities
- ✅ Real-time inventory tracking
- ✅ Transaction management (sales, purchases, returns, adjustments)
- ✅ Low stock alerts
- ✅ Search and filter capabilities
- ✅ Audit trail via inventory movements
- ✅ PostgreSQL database with Flyway migrations
- ✅ Comprehensive validation
- ✅ CORS enabled

## Technology Stack
- **Framework**: Spring Boot 3.5.7
- **Language**: Kotlin 1.9.25
- **Database**: PostgreSQL
- **Migration**: Flyway
- **Security**: Spring Security + JWT
- **ORM**: Spring Data JPA / Hibernate

## Getting Started

### Prerequisites
- JDK 21 or higher
- PostgreSQL 12 or higher
- Gradle (included via wrapper)

### Running the Application

#### Option 1: Using Docker Compose
```bash
docker-compose up
```

#### Option 2: Local Setup
```bash
./run-local.sh
```

The script will:
1. Prompt for PostgreSQL credentials
2. Test the database connection
3. Create the database if needed
4. Start the Spring Boot application

### Default Configuration
- **Server Port**: 8080
- **Database**: PostgreSQL on localhost:5432
- **Database Name**: defaultdb
- **Context Path**: /

## API Endpoints

### Health Check
- **GET** `/` - Root health check
- **GET** `/health` - Health status

### Authentication
All endpoints except `/`, `/health`, and `/api/auth/**` require JWT authentication.

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password"
}
```

Response:
```json
{
  "success": true,
  "message": "Authentication successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "email": "user@example.com",
    "message": "Login successful"
  }
}
```

#### Validate Token
```http
GET /api/auth/validate
Authorization: Bearer <token>
```

### Using JWT Token
Include the token in the Authorization header for all protected endpoints:
```http
Authorization: Bearer <your-jwt-token>
```

### Companies

#### Get All Companies
```http
GET /api/companies
Authorization: Bearer <token>
```

#### Get Company by ID
```http
GET /api/companies/{id}
Authorization: Bearer <token>
```

#### Create Company
```http
POST /api/companies
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Acme Corporation",
  "address": "123 Main St, City, State"
}
```

#### Update Company
```http
PUT /api/companies/{id}
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Updated Company Name",
  "address": "456 New St, City, State"
}
```

#### Delete Company
```http
DELETE /api/companies/{id}
Authorization: Bearer <token>
```

#### Search Companies
```http
GET /api/companies/search?name=Acme
Authorization: Bearer <token>
```

### Warehouses

#### Get All Warehouses
```http
GET /api/warehouses
Authorization: Bearer <token>
```

#### Get Warehouses by Company
```http
GET /api/warehouses/company/{companyId}
Authorization: Bearer <token>
```

#### Create Warehouse
```http
POST /api/warehouses
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Main Warehouse",
  "location": "Downtown",
  "capacity": "10000.00",
  "companyId": 1
}
```

### Products

#### Get All Products
```http
GET /api/products
Authorization: Bearer <token>
```

#### Get Product by SKU
```http
GET /api/products/sku/{sku}
Authorization: Bearer <token>
```

#### Create Product
```http
POST /api/products
Authorization: Bearer <token>
Content-Type: application/json

{
  "sku": "PROD-001",
  "name": "Widget",
  "description": "High-quality widget",
  "unitPrice": "29.99",
  "unitOfMeasure": "piece",
  "reorderLevel": 10
}
```

#### Search Products
```http
GET /api/products/search?name=Widget
Authorization: Bearer <token>
```

### Parties (Customers/Suppliers)

#### Get All Parties
```http
GET /api/parties
Authorization: Bearer <token>
```

#### Create Party
```http
POST /api/parties
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "555-1234",
  "address": "789 Customer St",
  "partyType": "customer"
}
```

**Party Types**: `customer`, `supplier`, `both`

#### Get Parties by Type
```http
GET /api/parties/type/customer
Authorization: Bearer <token>
```

### Inventory

#### Get All Inventory
```http
GET /api/inventory
Authorization: Bearer <token>
```

#### Get Inventory by Product
```http
GET /api/inventory/product/{productId}
Authorization: Bearer <token>
```

#### Get Inventory by Warehouse
```http
GET /api/inventory/warehouse/{warehouseId}
Authorization: Bearer <token>
```

#### Get Low Stock Items
```http
GET /api/inventory/low-stock
Authorization: Bearer <token>
```

#### Update Inventory
```http
PUT /api/inventory
Authorization: Bearer <token>
Content-Type: application/json

{
  "productId": 1,
  "warehouseId": 1,
  "quantity": 100
}
```

## Response Format
All API responses follow this standard format:

```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

Error responses:
```json
{
  "success": false,
  "message": "Error description",
  "data": null
}
```

## Database Schema
The application uses the following main tables:
- `companies` - Company information
- `warehouses` - Warehouse locations
- `products` - Product catalog
- `parties` - Customers and suppliers
- `inventory` - Current stock levels
- `transactions` - Sales, purchases, returns
- `transaction_items` - Transaction line items
- `inventory_movements` - Audit trail for inventory changes

## Security Features
- JWT token-based authentication
- Password encryption (BCrypt)
- CORS enabled for cross-origin requests
- Session management: STATELESS
- Protected endpoints require valid JWT token

## Environment Variables
- `DB_HOST` - PostgreSQL host (default: localhost)
- `DB_PORT` - PostgreSQL port (default: 5432)
- `DB_NAME` - Database name (default: defaultdb)
- `DB_USER` - Database user (default: postgres)
- `DB_PASSWORD` - Database password
- `JWT_SECRET` - Secret key for JWT signing

## Development

### Building
```bash
./gradlew build
```

### Running Tests
```bash
./gradlew test
```

### Running in Development Mode
```bash
./gradlew bootRun
```

## Migration Management
Flyway migrations are located in `src/main/resources/db/migration/`:
- `V1__Initial_Schema.sql` - Database schema
- `V2__Sample_Data.sql` - Sample data

## Error Handling
The API includes comprehensive error handling:
- Validation errors return detailed field-level messages
- Runtime exceptions return appropriate error messages
- HTTP status codes reflect the nature of errors

## Authors
- Vaidant Sharma (23BKT0016)
- Adheesh Garg (23BCT0122)

## Course
BCSE302L - Database Systems

## License
Educational Project
