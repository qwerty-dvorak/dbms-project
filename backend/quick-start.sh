#!/usr/bin/env bash
# quick-start.sh - Quick start guide for Inventra with Flyway
# Usage: ./quick-start.sh

set -euo pipefail

cat << 'EOF'
╔═══════════════════════════════════════════════════════════════╗
║                                                               ║
║   INVENTRA - Inventory Management System                     ║
║   Quick Start Guide with Flyway Migrations                   ║
║                                                               ║
╚═══════════════════════════════════════════════════════════════╝

SETUP COMPLETE! ✓

What was configured:
  ✓ Flyway database migrations
  ✓ PostgreSQL schema conversion
  ✓ Sample data for testing
  ✓ Development environment

════════════════════════════════════════════════════════════════

OPTION 1: Run with Local PostgreSQL
────────────────────────────────────────────────────────────────

  1. Make sure PostgreSQL is installed and running:
     $ sudo systemctl start postgresql

  2. Run the application:
     $ ./run-local.sh

  3. Follow the prompts to enter database credentials

  The script will:
     • Test database connection
     • Create database if needed
     • Set password if needed
     • Run Flyway migrations automatically
     • Start Spring Boot application

════════════════════════════════════════════════════════════════

OPTION 2: Run with Docker Compose
────────────────────────────────────────────────────────────────

  1. Start everything:
     $ docker-compose up -d

  2. Check logs:
     $ docker-compose logs -f backend

  Flyway will automatically:
     • Create all tables
     • Insert sample data
     • Validate schema

════════════════════════════════════════════════════════════════

VERIFY SETUP
────────────────────────────────────────────────────────────────

  Check migration files exist:
  $ ls -la src/main/resources/db/migration/

  You should see:
    ✓ V1__Initial_Schema.sql (creates all tables)
    ✓ V2__Sample_Data.sql (inserts test data)

════════════════════════════════════════════════════════════════

DATABASE STRUCTURE
────────────────────────────────────────────────────────────────

  Tables created by V1__Initial_Schema.sql:
    • companies
    • warehouses
    • parties (customers/suppliers)
    • products
    • inventory
    • transactions
    • transaction_items
    • inventory_movements

  Sample data from V2__Sample_Data.sql:
    • 3 companies
    • 4 warehouses
    • 5 parties
    • 8 products
    • Sample transactions and movements

════════════════════════════════════════════════════════════════

USEFUL COMMANDS
────────────────────────────────────────────────────────────────

  Check migration status:
  $ ./gradlew flywayInfo

  Validate migrations:
  $ ./gradlew flywayValidate

  Run application directly:
  $ ./gradlew bootRun

  Connect to database:
  $ psql -h localhost -U postgres -d inventra

════════════════════════════════════════════════════════════════

DOCUMENTATION
────────────────────────────────────────────────────────────────

  📖 MIGRATION_SETUP.md    - Complete setup documentation
  📖 src/main/resources/db/migration/README.md - Migration guide
  📖 schema.sql            - Original MySQL schema (reference)

════════════════════════════════════════════════════════════════

NEXT STEPS
────────────────────────────────────────────────────────────────

  1. ✓ Database migrations are ready
  2. → Create JPA entities matching the schema
  3. → Build Spring Data repositories
  4. → Create REST controllers
  5. → Add business logic services
  6. → Write tests

════════════════════════════════════════════════════════════════

TROUBLESHOOTING
────────────────────────────────────────────────────────────────

  PostgreSQL not running:
  $ sudo systemctl start postgresql
  $ sudo systemctl status postgresql

  Can't connect to database:
  $ sudo -u postgres psql
  postgres=# CREATE DATABASE inventra;
  postgres=# ALTER USER postgres PASSWORD 'your_password';

  Check application logs:
  $ ./gradlew bootRun --info

════════════════════════════════════════════════════════════════

Ready to start? Run one of these commands:

  → Local development:  ./run-local.sh
  → Docker setup:       docker-compose up
  → Direct Gradle:      ./gradlew bootRun

════════════════════════════════════════════════════════════════

EOF
