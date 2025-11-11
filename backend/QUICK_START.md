# Inventra Backend - Quick Start Guide

## 🚀 Quick Start

### Prerequisites
- Java 21+
- PostgreSQL 12+
- Gradle (included)

### 1. Start the Application

```bash
./run-local.sh
```

Follow the prompts to configure your database connection.

### 2. Test the Health Endpoint

```bash
curl http://localhost:8080/
```

Expected response:
```json
{
  "status": "UP",
  "service": "Inventra API",
  "message": "Inventory Management System is running",
  "timestamp": 1699123456789
}
```

### 3. Login to Get JWT Token

```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@inventra.com",
    "password": "any-password"
  }'
```

**Note**: For this demo, any password works. In production, implement proper password validation.

Response:
```json
{
  "success": true,
  "message": "Authentication successful",
  "data": {
    "token": "eyJhbGc...",
    "email": "admin@inventra.com",
    "message": "Login successful"
  }
}
```

### 4. Use the Token for Protected Endpoints

```bash
# Save the token
export TOKEN="your-jwt-token-here"

# Get all companies
curl http://localhost:8080/api/companies \
  -H "Authorization: Bearer $TOKEN"
```

## 📋 Available Test Users

The sample data includes these test users:

| Email | Party Type |
|-------|-----------|
| admin@inventra.com | both |
| customer@test.com | customer |
| supplier@test.com | supplier |
| john@example.com | customer |
| jane@example.com | supplier |
| abc@example.com | both |

## 🔑 API Endpoints Summary

### Public Endpoints (No Auth Required)
- `GET /` - Root health check
- `GET /health` - Health status
- `POST /api/auth/login` - Login
- `GET /api/auth/validate` - Validate token

### Protected Endpoints (Require JWT)

#### Companies
- `GET /api/companies` - List all
- `GET /api/companies/{id}` - Get by ID
- `POST /api/companies` - Create
- `PUT /api/companies/{id}` - Update
- `DELETE /api/companies/{id}` - Delete
- `GET /api/companies/search?name=...` - Search

#### Products
- `GET /api/products` - List all
- `GET /api/products/{id}` - Get by ID
- `GET /api/products/sku/{sku}` - Get by SKU
- `POST /api/products` - Create
- `PUT /api/products/{id}` - Update
- `DELETE /api/products/{id}` - Delete
- `GET /api/products/search?name=...` - Search

#### Warehouses
- `GET /api/warehouses` - List all
- `GET /api/warehouses/{id}` - Get by ID
- `GET /api/warehouses/company/{companyId}` - By company
- `POST /api/warehouses` - Create
- `PUT /api/warehouses/{id}` - Update
- `DELETE /api/warehouses/{id}` - Delete

#### Parties
- `GET /api/parties` - List all
- `GET /api/parties/{id}` - Get by ID
- `GET /api/parties/type/{type}` - By type (customer/supplier/both)
- `POST /api/parties` - Create
- `PUT /api/parties/{id}` - Update
- `DELETE /api/parties/{id}` - Delete
- `GET /api/parties/search?name=...` - Search

#### Inventory
- `GET /api/inventory` - List all
- `GET /api/inventory/product/{productId}` - By product
- `GET /api/inventory/warehouse/{warehouseId}` - By warehouse
- `GET /api/inventory/low-stock` - Low stock items
- `PUT /api/inventory` - Update inventory

## 📊 Sample Data

The application comes with pre-populated sample data:
- 3 Companies
- 4 Warehouses
- 8 Products
- 8 Parties
- 14 Inventory records
- 5 Transactions
- 11 Transaction items
- 10 Inventory movements

## 🛠️ Development

### Build
```bash
./gradlew build
```

### Run Tests
```bash
./gradlew test
```

### Clean Build
```bash
./gradlew clean build
```

## 🗄️ Database

### Access PostgreSQL
```bash
psql -h localhost -U postgres -d defaultdb
```

### View Tables
```sql
\dt
```

### Check Sample Data
```sql
SELECT * FROM companies;
SELECT * FROM products;
SELECT * FROM parties;
SELECT * FROM inventory;
```

## 📝 Environment Variables

Create a `.env` file or export these variables:

```bash
export DB_HOST=localhost
export DB_PORT=5432
export DB_NAME=defaultdb
export DB_USER=postgres
export DB_PASSWORD=your-password
export JWT_SECRET=your-secret-key-min-256-bits
```

## 🐳 Docker (Optional)

### Using Docker Compose
```bash
docker-compose up
```

This will start both PostgreSQL and the Spring Boot application.

## 📚 Documentation

- [API Documentation](./API_DOCUMENTATION.md) - Complete API reference
- [API Testing Guide](./API_TESTING_GUIDE.md) - Testing examples
- [Migration Setup](./MIGRATION_SETUP.md) - Database migration guide

## 🔒 Security Notes

### Current Implementation (Demo)
- JWT authentication is implemented
- Password validation is **not** implemented (accepts any password)
- This is for **demonstration purposes only**

### For Production
Add to `V1__Initial_Schema.sql`:
```sql
ALTER TABLE parties ADD COLUMN password_hash VARCHAR(255);
```

Update authentication service to:
1. Hash passwords using BCrypt
2. Validate password hashes on login
3. Implement password reset functionality
4. Add role-based access control (RBAC)

## 🎯 Next Steps

1. **Test the API**: Use the testing guide to explore all endpoints
2. **Add Your Data**: Create companies, products, and inventory
3. **Implement Frontend**: Connect a React/Vue/Angular frontend
4. **Add Features**: 
   - Transaction creation
   - Inventory movement tracking
   - Reporting and analytics
   - Email notifications for low stock

## 🐛 Troubleshooting

### Port 8080 Already in Use
```bash
# Change port in application.yaml or:
export SERVER_PORT=8081
./gradlew bootRun
```

### Database Connection Failed
```bash
# Check PostgreSQL is running
sudo systemctl status postgresql

# Check credentials
psql -h localhost -U postgres -d defaultdb
```

### Flyway Migration Failed
```bash
# Check migration status
./gradlew flywayInfo

# Repair if needed
./gradlew flywayRepair
```

### JWT Token Invalid
- Tokens expire after 24 hours
- Login again to get a new token
- Check that JWT_SECRET is consistent

## 📧 Support

For issues or questions:
- Check the documentation files
- Review error messages in console
- Verify database connection
- Ensure Java 21+ is installed

## 🎓 Academic Project

**Course**: BCSE302L - Database Systems  
**Authors**: Vaidant Sharma (23BKT0016), Adheesh Garg (23BCT0122)  
**Institution**: VIT University  
**Year**: 2025

---

**Happy Coding! 🚀**
