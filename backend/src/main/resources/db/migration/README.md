# Database Migrations

This directory contains Flyway database migrations for the Inventra inventory management system.

## Migration Files

Flyway migrations follow a versioned naming convention:

```
V{version}__{description}.sql
```

### Current Migrations

1. **V1__Initial_Schema.sql** - Creates the complete database schema including:
   - Companies, Warehouses, Parties (customers/suppliers)
   - Products and Inventory tracking
   - Transactions and Transaction Items
   - Inventory Movements (audit trail)
   - All necessary indexes for performance

2. **V2__Sample_Data.sql** - Inserts sample data for development/testing
   - Sample companies, warehouses, parties
   - Sample products and inventory
   - Sample transactions and movements

## Key PostgreSQL Differences from MySQL

The schema has been converted from MySQL to PostgreSQL with the following changes:

1. **AUTO_INCREMENT → SERIAL**: PostgreSQL uses SERIAL for auto-incrementing primary keys
2. **ENUM Types**: Created custom ENUM types (party_type_enum, transaction_type_enum, etc.)
3. **REGEXP → ~***: PostgreSQL uses `~*` for case-insensitive regex matching
4. **ON UPDATE CURRENT_TIMESTAMP**: Implemented via trigger function for inventory table
5. **CASCADE**: Added CASCADE to DROP statements for PostgreSQL compatibility

## How Flyway Works

1. **First Run**: Flyway creates a `flyway_schema_history` table to track migrations
2. **Subsequent Runs**: Only new migrations (higher version numbers) are executed
3. **Validation**: Flyway validates that previously run migrations haven't changed
4. **Baseline**: If working with existing database, Flyway can baseline at current version

## Configuration

Flyway is configured in `application.yaml`:

```yaml
spring:
  flyway:
    enabled: true
    baseline-on-migrate: true
    locations: classpath:db/migration
    validate-on-migrate: true
```

## Adding New Migrations

To add a new migration:

1. Create a new file: `V3__Your_Description.sql`
2. Write your SQL changes
3. Restart the application - Flyway will automatically apply it

Example:
```sql
-- V3__Add_Product_Categories.sql
CREATE TABLE product_categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT
);

ALTER TABLE products ADD COLUMN category_id INT;
ALTER TABLE products ADD CONSTRAINT fk_product_category 
    FOREIGN KEY (category_id) REFERENCES product_categories(id);
```

## Running Migrations

Migrations run automatically when the Spring Boot application starts.

### Manual Migration Commands (if needed)

```bash
# Check migration status
./gradlew flywayInfo

# Run migrations manually
./gradlew flywayMigrate

# Validate migrations
./gradlew flywayValidate

# Clean database (⚠️ DANGER: Drops all objects)
./gradlew flywayClean
```

## Troubleshooting

### Migration Failed

If a migration fails:

1. Check the error in console output
2. Fix the SQL in the migration file
3. Clean the database or repair Flyway:
   ```bash
   ./gradlew flywayRepair
   ```
4. Re-run the application

### Working with Existing Database

If you have an existing database:

1. `baseline-on-migrate: true` in config allows Flyway to start tracking
2. Flyway marks the current state as baseline
3. Only new migrations will be applied

## Best Practices

1. **Never modify existing migrations** - Create new ones instead
2. **Test migrations** on a copy of production data before deploying
3. **Keep migrations small** - One logical change per migration
4. **Use descriptive names** - Make it clear what each migration does
5. **Add comments** - Document complex changes
6. **Backup before migration** - Always have a recovery plan

## Resources

- [Flyway Documentation](https://flywaydb.org/documentation/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Spring Boot Flyway Integration](https://docs.spring.io/spring-boot/docs/current/reference/html/howto.html#howto.data-initialization.migration-tool.flyway)
