# Inventra - Inventory Management System

A comprehensive, enterprise-grade inventory management system built with Spring Boot and Kotlin, featuring JWT authentication, CRUD operations, and real-time inventory tracking.

## 🌟 Features

### Core Functionality
- ✅ **Complete CRUD Operations** for all entities
- ✅ **JWT-Based Authentication** with token validation
- ✅ **Real-time Inventory Tracking** across multiple warehouses
- ✅ **Transaction Management** (Sales, Purchases, Returns, Adjustments)
- ✅ **Low Stock Alerts** with configurable reorder levels
- ✅ **Search & Filter** capabilities across all entities
- ✅ **Audit Trail** via inventory movement tracking
- ✅ **Multi-warehouse Support** with company hierarchy

### Technical Features
- 🔒 Spring Security with JWT authentication
- 🗄️ PostgreSQL database with Flyway migrations
- 🎯 RESTful API design
- ✔️ Input validation with Jakarta Bean Validation
- 🌐 CORS enabled for cross-origin requests
- 📊 Comprehensive error handling
- 🔄 Transactional data integrity
- 📝 Extensive API documentation

## 🚀 Quick Start

### Prerequisites
- **JDK 21** or higher
- **PostgreSQL 12+** running locally or via Docker
- **Gradle** (wrapper included)

### Option 1: Local Setup (Recommended)
```bash
# Clone and navigate to project
cd /home/hydenix/vit/dbms/backend

# Run the setup script
./run-local.sh
```

The script will:
1. Prompt for PostgreSQL credentials
2. Test database connectivity
3. Create database if needed
4. Start the Spring Boot application

### Option 2: Docker Compose
```bash
docker-compose up
```

### Verify Installation
```bash
# Test health endpoint
curl http://localhost:8080/

# Expected response:
{
  "status": "UP",
  "service": "Inventra API",
  "message": "Inventory Management System is running",
  "timestamp": 1699123456789
}
```

## 📚 Documentation

Comprehensive documentation is available:

1. **[QUICK_START.md](./QUICK_START.md)** - Get started in 5 minutes
2. **[API_DOCUMENTATION.md](./API_DOCUMENTATION.md)** - Complete API reference
3. **[API_TESTING_GUIDE.md](./API_TESTING_GUIDE.md)** - cURL and HTTPie examples
4. **[MIGRATION_SETUP.md](./MIGRATION_SETUP.md)** - Database migration guide

## 🔑 Authentication

### Login to Get JWT Token
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@inventra.com",
    "password": "any-password"
  }'
```

### Using the Token
```bash
# Save token from login response
export TOKEN="your-jwt-token"

# Use in API calls
curl http://localhost:8080/api/products \
  -H "Authorization: Bearer $TOKEN"
```

### Test Users (Pre-loaded)
| Email | Type |
|-------|------|
| admin@inventra.com | Admin (both) |
| customer@test.com | Customer |
| supplier@test.com | Supplier |

**Note**: Current implementation accepts any password for demo purposes.

## 📋 API Endpoints Overview

### Public Endpoints (No Auth)
- `GET /` - Root health check
- `GET /health` - Service health status
- `POST /api/auth/login` - Authenticate and get JWT token
- `GET /api/auth/validate` - Validate JWT token

### Protected Endpoints (Require JWT)

#### Companies
```
GET    /api/companies              - List all companies
GET    /api/companies/{id}         - Get company by ID
POST   /api/companies              - Create company
PUT    /api/companies/{id}         - Update company
DELETE /api/companies/{id}         - Delete company
GET    /api/companies/search       - Search companies by name
```

#### Products
```
GET    /api/products               - List all products
GET    /api/products/{id}          - Get product by ID
GET    /api/products/sku/{sku}     - Get product by SKU
POST   /api/products               - Create product
PUT    /api/products/{id}          - Update product
DELETE /api/products/{id}          - Delete product
GET    /api/products/search        - Search products by name
```

#### Warehouses
```
GET    /api/warehouses                    - List all warehouses
GET    /api/warehouses/{id}               - Get warehouse by ID
GET    /api/warehouses/company/{companyId} - Get warehouses by company
POST   /api/warehouses                    - Create warehouse
PUT    /api/warehouses/{id}               - Update warehouse
DELETE /api/warehouses/{id}               - Delete warehouse
```

#### Parties (Customers/Suppliers)
```
GET    /api/parties               - List all parties
GET    /api/parties/{id}          - Get party by ID
GET    /api/parties/type/{type}   - Get parties by type
POST   /api/parties               - Create party
PUT    /api/parties/{id}          - Update party
DELETE /api/parties/{id}          - Delete party
GET    /api/parties/search        - Search parties by name
```

#### Inventory
```
GET    /api/inventory                        - List all inventory
GET    /api/inventory/product/{productId}    - Get inventory by product
GET    /api/inventory/warehouse/{warehouseId} - Get inventory by warehouse
GET    /api/inventory/low-stock              - Get low stock items
PUT    /api/inventory                        - Update inventory quantity
```

## 🗄️ Database Schema

### Main Tables
- **companies** - Organization information
- **warehouses** - Storage locations linked to companies
- **products** - Product catalog with SKU, pricing, reorder levels
- **parties** - Customers and suppliers
- **inventory** - Current stock levels (product × warehouse)
- **transactions** - Sales, purchases, returns, adjustments
- **transaction_items** - Line items for each transaction
- **inventory_movements** - Complete audit trail

### Entity Relationships
```
companies (1) ──< (N) warehouses
warehouses (1) ──< (N) inventory (N) >── (1) products
parties (1) ──< (N) transactions
transactions (1) ──< (N) transaction_items (N) >── (1) products
```

## 🛠️ Technology Stack

| Component | Technology |
|-----------|-----------|
| **Backend Framework** | Spring Boot 3.5.7 |
| **Language** | Kotlin 1.9.25 |
| **Build Tool** | Gradle 8.14.3 |
| **Database** | PostgreSQL 12+ |
| **ORM** | Spring Data JPA / Hibernate |
| **Migration** | Flyway |
| **Security** | Spring Security + JWT |
| **Validation** | Jakarta Bean Validation |
| **API Style** | RESTful |

## 📦 Project Structure

```
backend/
├── src/
│   ├── main/
│   │   ├── kotlin/com/inventra/inventra/
│   │   │   ├── config/           # Security, JWT, CORS configs
│   │   │   ├── controller/       # REST controllers
│   │   │   ├── dto/              # Data Transfer Objects
│   │   │   ├── entity/           # JPA entities
│   │   │   ├── exception/        # Global exception handler
│   │   │   ├── repository/       # Spring Data repositories
│   │   │   ├── security/         # JWT & auth implementation
│   │   │   ├── service/          # Business logic
│   │   │   └── InventraApplication.kt
│   │   └── resources/
│   │       ├── application.yaml  # Application configuration
│   │       └── db/migration/     # Flyway SQL migrations
│   └── test/
├── build.gradle.kts              # Gradle build configuration
├── docker-compose.yml            # Docker setup
├── run-local.sh                  # Local setup script
└── Documentation files
```

## 🔧 Development

### Build Project
```bash
./gradlew clean build
```

### Run Tests
```bash
./gradlew test
```

### Run Application
```bash
./gradlew bootRun
```

### Check Dependencies
```bash
./gradlew dependencies
```

## 🌍 Environment Variables

Configure via environment variables or `.env` file:

```bash
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=defaultdb
DB_USER=postgres
DB_PASSWORD=your-password

# JWT Configuration
JWT_SECRET=your-secret-key-must-be-at-least-256-bits-long
JWT_EXPIRATION=86400000  # 24 hours in milliseconds

# Server Configuration (optional)
SERVER_PORT=8080
```

## 📊 Sample Data

The application includes comprehensive sample data:
- **3** Companies
- **4** Warehouses
- **8** Products (laptops, office supplies, accessories)
- **8** Parties (customers, suppliers)
- **14** Inventory records across warehouses
- **5** Transactions (sales, purchases, returns)
- **10** Inventory movements for audit trail

## 🧪 Testing the API

### Using cURL
```bash
# Login
TOKEN=$(curl -s -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@inventra.com","password":"test"}' \
  | jq -r '.data.token')

# Get all products
curl http://localhost:8080/api/products \
  -H "Authorization: Bearer $TOKEN"

# Create a new product
curl -X POST http://localhost:8080/api/products \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "sku": "NEW-001",
    "name": "New Product",
    "description": "Test product",
    "unitPrice": "99.99",
    "unitOfMeasure": "unit",
    "reorderLevel": 10
  }'
```

See [API_TESTING_GUIDE.md](./API_TESTING_GUIDE.md) for more examples.

## 🐛 Troubleshooting

### Database Connection Issues
```bash
# Check PostgreSQL is running
sudo systemctl status postgresql

# Test connection
psql -h localhost -U postgres -d defaultdb
```

### Port Already in Use
```bash
# Find process using port 8080
sudo lsof -i :8080

# Kill process or change port
export SERVER_PORT=8081
```

### Flyway Migration Errors
```bash
# Check migration status
./gradlew flywayInfo

# Repair migrations if needed
./gradlew flywayRepair

# Clean and re-migrate (CAUTION: deletes all data)
./gradlew flywayClean flywayMigrate
```

### Build Errors
```bash
# Clean and rebuild
./gradlew clean build --refresh-dependencies
```

## 🔒 Security Considerations

### Current Implementation (Development)
- ✅ JWT authentication implemented
- ✅ Token-based authorization
- ✅ CORS configured
- ⚠️ Password validation **NOT** implemented (accepts any password)
- ⚠️ No role-based access control (RBAC)

### Production Recommendations
1. **Password Security**
   - Add `password_hash` column to parties table
   - Implement BCrypt password hashing
   - Add password strength validation
   - Implement password reset flow

2. **Enhanced Security**
   - Add role-based access control (RBAC)
   - Implement refresh tokens
   - Add rate limiting
   - Enable HTTPS only
   - Add audit logging
   - Implement OAuth2/OpenID Connect

3. **Configuration**
   - Use strong JWT secret (256+ bits)
   - Store secrets in secure vault (not in code)
   - Enable SSL/TLS for database connections
   - Configure appropriate CORS origins

## 📈 Future Enhancements

- [ ] Advanced reporting and analytics
- [ ] Email notifications for low stock
- [ ] Barcode/QR code integration
- [ ] Batch operations for inventory updates
- [ ] Export functionality (CSV, Excel, PDF)
- [ ] Real-time dashboard with WebSockets
- [ ] Mobile application API
- [ ] Multi-tenant support
- [ ] Advanced search with Elasticsearch
- [ ] Caching with Redis

## 🎓 Academic Information

**Project**: Inventory Management System (Inventra)  
**Course**: BCSE302L - Database Systems  
**Institution**: VIT University  
**Academic Year**: 2025

### Team Members
- **Vaidant Sharma** - 23BKT0016
- **Adheesh Garg** - 23BCT0122

### Project Scope
This project demonstrates:
- Database design and normalization
- SQL and PostgreSQL features (ENUMs, triggers, constraints)
- RESTful API development
- ORM usage with JPA/Hibernate
- Database migration management
- Transaction management
- Security implementation

## 📄 License

Educational Project - For Academic Purposes

## 🤝 Contributing

This is an academic project. For improvements or bug reports, please contact the team members.

## 📞 Support

For questions or issues:
1. Check the documentation in `/docs` folder
2. Review error logs in console output
3. Verify database connectivity
4. Ensure all prerequisites are met

---

**Built with ❤️ using Spring Boot, Kotlin, and PostgreSQL**

Last Updated: November 2025 — Docker Compose setup

This adds a Docker Compose setup to run a local Postgres database and the Spring Boot backend with a persistent volume and DB seeding.

Files added:
- `docker-compose.yml` — starts Postgres and the backend service
- `docker/postgres/initdb/schema.sql` — initialization SQL executed by Postgres on first start
- `Dockerfile` — multi-stage build for the backend
- `.dockerignore` — files excluded from build context

Quick start:

1. From the `backend/` directory run:

```bash
docker compose up --build
```

2. The backend will be available at http://localhost:8080 and Postgres on port 5432.

Environment variables (can be adjusted in `docker-compose.yml`):
- `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`

Notes:
- The provided `schema.sql` is copied into Postgres' `docker-entrypoint-initdb.d` directory and will run only the first time the container is initialized (when the volume is empty).
- If you want to re-run the initialization, remove the `inventra_db_data` Docker volume:

```bash
docker volume rm vit_db_inventra_inventra_db_data
```

Replace the volume name above with the one listed in `docker volume ls` if different.
