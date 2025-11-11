# API Testing Examples

## Using cURL

### 1. Health Check
```bash
curl http://localhost:8080/
```

### 2. Authentication

First, create a party (user) to login with:
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@inventra.com",
    "password": "admin123"
  }'
```

Save the token from the response and use it in subsequent requests.

### 3. Create Company (Protected Route)
```bash
curl -X POST http://localhost:8080/api/companies \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "name": "Tech Solutions Inc",
    "address": "123 Tech Street, Silicon Valley, CA"
  }'
```

### 4. Get All Companies
```bash
curl -X GET http://localhost:8080/api/companies \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### 5. Create Product
```bash
curl -X POST http://localhost:8080/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "sku": "LAPTOP-001",
    "name": "Dell Latitude 5420",
    "description": "Business laptop with 16GB RAM",
    "unitPrice": "899.99",
    "unitOfMeasure": "unit",
    "reorderLevel": 5
  }'
```

### 6. Create Party
```bash
curl -X POST http://localhost:8080/api/parties \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "name": "Acme Corp",
    "email": "contact@acme.com",
    "phone": "555-0123",
    "address": "456 Business Ave",
    "partyType": "customer"
  }'
```

### 7. Create Warehouse
```bash
curl -X POST http://localhost:8080/api/warehouses \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "name": "Central Warehouse",
    "location": "New York, NY",
    "capacity": "50000.00",
    "companyId": 1
  }'
```

### 8. Update Inventory
```bash
curl -X PUT http://localhost:8080/api/inventory \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "productId": 1,
    "warehouseId": 1,
    "quantity": 150
  }'
```

### 9. Get Low Stock Items
```bash
curl -X GET http://localhost:8080/api/inventory/low-stock \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### 10. Search Products
```bash
curl -X GET "http://localhost:8080/api/products/search?name=Laptop" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Using HTTPie

### Install HTTPie
```bash
# Ubuntu/Debian
sudo apt install httpie

# macOS
brew install httpie
```

### Examples

#### Health Check
```bash
http GET localhost:8080/
```

#### Login
```bash
http POST localhost:8080/api/auth/login \
  email=admin@inventra.com \
  password=admin123
```

#### Create Company
```bash
http POST localhost:8080/api/companies \
  Authorization:"Bearer YOUR_JWT_TOKEN" \
  name="Tech Solutions Inc" \
  address="123 Tech Street, Silicon Valley, CA"
```

#### Get All Products
```bash
http GET localhost:8080/api/products \
  Authorization:"Bearer YOUR_JWT_TOKEN"
```

## Testing Workflow

### 1. Start the Application
```bash
./run-local.sh
```

### 2. Verify Health
```bash
curl http://localhost:8080/health
```

Expected response:
```json
{
  "status": "UP",
  "service": "Inventra"
}
```

### 3. Create Sample Data
The sample data migration (V2__Sample_Data.sql) will automatically create initial records.

### 4. Login with Sample User
Use one of the parties created in the sample data to login:
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john.customer@email.com",
    "password": "password"
  }'
```

### 5. Test CRUD Operations
Use the token from step 4 to test all CRUD endpoints.

## Environment Setup for Testing

### Export Token as Environment Variable
```bash
export TOKEN="your-jwt-token-here"
```

Then use it in requests:
```bash
curl -X GET http://localhost:8080/api/products \
  -H "Authorization: Bearer $TOKEN"
```

## Common Response Codes
- `200 OK` - Successful GET, PUT, DELETE
- `201 Created` - Successful POST
- `400 Bad Request` - Validation error or bad input
- `401 Unauthorized` - Missing or invalid JWT token
- `404 Not Found` - Resource not found
- `500 Internal Server Error` - Server error

## Troubleshooting

### Token Expired
If you get a 401 error, your token may have expired. Login again to get a new token.

### Database Connection Issues
Ensure PostgreSQL is running and credentials are correct:
```bash
psql -h localhost -U postgres -d defaultdb
```

### Port Already in Use
If port 8080 is in use, change it in `application.yaml` or set:
```bash
export SERVER_PORT=8081
```
