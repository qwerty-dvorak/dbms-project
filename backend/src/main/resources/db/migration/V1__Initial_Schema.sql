-- =====================================================
-- Inventory Management System Database Schema
-- =====================================================
-- Author: Vaidant Sharma (23BKT0016), Adheesh Garg (23BCT0122)
-- Course: BCSE302L - Database Systems
-- Date: September 29, 2025
-- Converted to PostgreSQL for Flyway Migration
-- =====================================================

-- Drop tables if they exist (in reverse order of dependencies)
DROP TABLE IF EXISTS inventory_movements CASCADE;
DROP TABLE IF EXISTS transaction_items CASCADE;
DROP TABLE IF EXISTS transactions CASCADE;
DROP TABLE IF EXISTS inventory CASCADE;
DROP TABLE IF EXISTS products CASCADE;
DROP TABLE IF EXISTS parties CASCADE;
DROP TABLE IF EXISTS warehouses CASCADE;
DROP TABLE IF EXISTS companies CASCADE;

-- Drop custom types if they exist
DROP TYPE IF EXISTS party_type_enum CASCADE;
DROP TYPE IF EXISTS transaction_type_enum CASCADE;
DROP TYPE IF EXISTS transaction_status_enum CASCADE;
DROP TYPE IF EXISTS movement_type_enum CASCADE;

-- Create custom ENUM types for PostgreSQL
CREATE TYPE party_type_enum AS ENUM ('customer', 'supplier', 'both');
CREATE TYPE transaction_type_enum AS ENUM ('sale', 'purchase', 'return', 'adjustment');
CREATE TYPE transaction_status_enum AS ENUM ('pending', 'completed', 'cancelled');
CREATE TYPE movement_type_enum AS ENUM ('in', 'out', 'transfer', 'adjustment');

-- =====================================================
-- Table: companies
-- Description: Stores company information
-- =====================================================
CREATE TABLE companies (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_company_name CHECK (LENGTH(TRIM(name)) > 0)
);

-- =====================================================
-- Table: warehouses
-- Description: Stores warehouse information linked to companies
-- =====================================================
CREATE TABLE warehouses (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    location VARCHAR(255),
    capacity DECIMAL(10, 2),
    company_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_warehouse_company 
        FOREIGN KEY (company_id) 
        REFERENCES companies(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,
    CONSTRAINT chk_warehouse_name CHECK (LENGTH(TRIM(name)) > 0),
    CONSTRAINT chk_warehouse_capacity CHECK (capacity >= 0)
);

-- =====================================================
-- Table: parties
-- Description: Stores customer/supplier information
-- =====================================================
CREATE TABLE parties (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(20),
    address TEXT,
    party_type party_type_enum NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_party_name CHECK (LENGTH(TRIM(name)) > 0),
    CONSTRAINT chk_party_email CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$')
);

-- =====================================================
-- Table: products
-- Description: Stores product information
-- =====================================================
CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    sku VARCHAR(100) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    unit_price DECIMAL(10, 2) NOT NULL,
    unit_of_measure VARCHAR(50),
    reorder_level INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_product_sku CHECK (LENGTH(TRIM(sku)) > 0),
    CONSTRAINT chk_product_name CHECK (LENGTH(TRIM(name)) > 0),
    CONSTRAINT chk_product_price CHECK (unit_price >= 0),
    CONSTRAINT chk_reorder_level CHECK (reorder_level >= 0)
);

-- =====================================================
-- Table: inventory
-- Description: Tracks product quantities in warehouses
-- =====================================================
CREATE TABLE inventory (
    product_id INT NOT NULL,
    warehouse_id INT NOT NULL,
    quantity INT NOT NULL DEFAULT 0,
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (product_id, warehouse_id),
    CONSTRAINT fk_inventory_product 
        FOREIGN KEY (product_id) 
        REFERENCES products(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,
    CONSTRAINT fk_inventory_warehouse 
        FOREIGN KEY (warehouse_id) 
        REFERENCES warehouses(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,
    CONSTRAINT chk_inventory_quantity CHECK (quantity >= 0)
);

-- Create trigger to update last_updated timestamp
CREATE OR REPLACE FUNCTION update_inventory_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    NEW.last_updated = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER inventory_update_timestamp
    BEFORE UPDATE ON inventory
    FOR EACH ROW
    EXECUTE FUNCTION update_inventory_timestamp();

-- =====================================================
-- Table: transactions
-- Description: Stores transaction headers (sales/purchases)
-- =====================================================
CREATE TABLE transactions (
    id SERIAL PRIMARY KEY,
    transaction_type transaction_type_enum NOT NULL,
    transaction_date DATE NOT NULL,
    party_id INT NOT NULL,
    total_amount DECIMAL(12, 2) NOT NULL DEFAULT 0.00,
    status transaction_status_enum DEFAULT 'pending',
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_transaction_party 
        FOREIGN KEY (party_id) 
        REFERENCES parties(id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE,
    CONSTRAINT chk_transaction_amount CHECK (total_amount >= 0)
);

-- =====================================================
-- Table: transaction_items
-- Description: Stores line items for each transaction
-- =====================================================
CREATE TABLE transaction_items (
    id SERIAL PRIMARY KEY,
    transaction_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL,
    unit_price DECIMAL(10, 2) NOT NULL,
    line_total DECIMAL(12, 2) GENERATED ALWAYS AS (quantity * unit_price) STORED,
    CONSTRAINT fk_transitem_transaction 
        FOREIGN KEY (transaction_id) 
        REFERENCES transactions(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,
    CONSTRAINT fk_transitem_product 
        FOREIGN KEY (product_id) 
        REFERENCES products(id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE,
    CONSTRAINT chk_transitem_quantity CHECK (quantity > 0),
    CONSTRAINT chk_transitem_price CHECK (unit_price >= 0)
);

-- =====================================================
-- Table: inventory_movements
-- Description: Tracks all inventory movements for audit trail
-- =====================================================
CREATE TABLE inventory_movements (
    id SERIAL PRIMARY KEY,
    product_id INT NOT NULL,
    warehouse_id INT NOT NULL,
    trans_id INT,
    movement_type movement_type_enum NOT NULL,
    quantity INT NOT NULL,
    movement_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    notes TEXT,
    CONSTRAINT fk_movement_product 
        FOREIGN KEY (product_id) 
        REFERENCES products(id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE,
    CONSTRAINT fk_movement_warehouse 
        FOREIGN KEY (warehouse_id) 
        REFERENCES warehouses(id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE,
    CONSTRAINT fk_movement_transaction 
        FOREIGN KEY (trans_id) 
        REFERENCES transactions(id)
        ON DELETE SET NULL
        ON UPDATE CASCADE,
    CONSTRAINT chk_movement_quantity CHECK (quantity != 0)
);

-- =====================================================
-- INDEXES for Performance Optimization
-- =====================================================

-- Warehouses indexes
CREATE INDEX idx_warehouse_company ON warehouses(company_id);

-- Parties indexes
CREATE INDEX idx_party_type ON parties(party_type);
CREATE INDEX idx_party_email ON parties(email);

-- Products indexes
CREATE INDEX idx_product_sku ON products(sku);

-- Inventory indexes
CREATE INDEX idx_inventory_warehouse ON inventory(warehouse_id);
CREATE INDEX idx_inventory_product ON inventory(product_id);

-- Transactions indexes
CREATE INDEX idx_transaction_party ON transactions(party_id);
CREATE INDEX idx_transaction_date ON transactions(transaction_date);
CREATE INDEX idx_transaction_type ON transactions(transaction_type);
CREATE INDEX idx_transaction_status ON transactions(status);

-- Transaction items indexes
CREATE INDEX idx_transitem_transaction ON transaction_items(transaction_id);
CREATE INDEX idx_transitem_product ON transaction_items(product_id);

-- Inventory movements indexes
CREATE INDEX idx_movement_product ON inventory_movements(product_id);
CREATE INDEX idx_movement_warehouse ON inventory_movements(warehouse_id);
CREATE INDEX idx_movement_transaction ON inventory_movements(trans_id);
CREATE INDEX idx_movement_date ON inventory_movements(movement_date);

-- =====================================================
-- END OF SCHEMA
-- =====================================================
