#!/usr/bin/env bash
# run-local.sh - Run Spring Boot app with local PostgreSQL
# Usage: ./run-local.sh

set -euo pipefail

echo "==================================="
echo "Running Inventra locally (no Docker)"
echo "==================================="
echo ""

# Prompt for database credentials
read -p "PostgreSQL Host [localhost]: " db_host
db_host=${db_host:-localhost}

read -p "PostgreSQL Port [5432]: " db_port
db_port=${db_port:-5432}

read -p "Database Name [defaultdb]: " db_name
db_name=${db_name:-defaultdb}

read -p "PostgreSQL User [postgres]: " db_user
db_user=${db_user:-postgres}

read -sp "PostgreSQL Password: " db_password
echo ""

echo ""
echo "Testing connection..."

# Test connection
if PGPASSWORD="$db_password" psql -h "$db_host" -p "$db_port" -U "$db_user" -d "$db_name" -c '\q' 2>/dev/null; then
  echo "✓ Connection successful!"
else
  echo "✗ Connection failed. Attempting to fix..."
  echo ""
  
  # Try to create database and set password
  echo "Setting up PostgreSQL user and database..."
  
  # Set password for postgres user
  if sudo -u postgres psql -c "ALTER USER $db_user PASSWORD '$db_password';" 2>/dev/null; then
    echo "✓ Password set for user $db_user"
  else
    echo "⚠ Could not set password (you may need sudo access)"
  fi
  
  # Create database if it doesn't exist
  if sudo -u postgres psql -tc "SELECT 1 FROM pg_database WHERE datname = '$db_name'" | grep -q 1; then
    echo "✓ Database $db_name already exists"
  else
    if sudo -u postgres createdb "$db_name" 2>/dev/null; then
      echo "✓ Database $db_name created"
    else
      echo "✗ Could not create database $db_name"
      exit 1
    fi
  fi
  
  # Test connection again
  echo ""
  echo "Testing connection again..."
  if PGPASSWORD="$db_password" psql -h "$db_host" -p "$db_port" -U "$db_user" -d "$db_name" -c '\q' 2>/dev/null; then
    echo "✓ Connection successful!"
  else
    echo "✗ Connection still failed. Please check your credentials manually."
    echo ""
    echo "Manual setup commands:"
    echo "  sudo -u postgres createdb $db_name"
    echo "  sudo -u postgres psql -c \"ALTER USER $db_user PASSWORD '$db_password';\""
    exit 1
  fi
fi

echo ""
echo "Starting Spring Boot application..."
echo ""

# Export environment variables and run
export DB_HOST="$db_host"
export DB_PORT="$db_port"
export DB_NAME="$db_name"
export DB_USER="$db_user"
export DB_PASSWORD="$db_password"

./gradlew bootRun
