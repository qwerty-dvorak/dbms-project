-- =====================================================
-- Inventory Management System Database Schema
-- =====================================================
-- Author: Vaidant Sharma (23BKT0016), Adheesh Garg (23BCT0122)
-- Course: BCSE302L - Database Systems
-- Date: September 29, 2025
-- =====================================================

-- Drop tables if they exist (in reverse order of dependencies)
DROP TABLE IF EXISTS inventory_movements;
DROP TABLE IF EXISTS transaction_items;
DROP TABLE IF EXISTS transactions;
DROP TABLE IF EXISTS inventory;
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS parties;
DROP TABLE IF EXISTS warehouses;
DROP TABLE IF EXISTS companies;

-- =====================================================
-- Table: companies
-- Description: Stores company information
-- =====================================================
CREATE TABLE companies (
    id INT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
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
    id INT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    name VARCHAR(255) NOT NULL,
    location VARCHAR(255),
    capacity NUMERIC(10, 2),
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
    id INT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(20),
    address TEXT,
    party_type VARCHAR(10) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_party_name CHECK (LENGTH(TRIM(name)) > 0)
);

-- =====================================================
-- Table: products
-- Description: Stores product information
-- =====================================================
CREATE TABLE products (
    id INT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    sku VARCHAR(100) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    unit_price NUMERIC(10, 2) NOT NULL,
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
    PRIMARY KEY (product_id, warehouse_id)
);

-- =====================================================
-- Table: transactions
-- Description: Stores transaction headers (sales/purchases)
-- =====================================================
CREATE TABLE transactions (
    id INT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    transaction_type VARCHAR(20) NOT NULL,
    transaction_date DATE NOT NULL,
    party_id INT NOT NULL,
    total_amount NUMERIC(12, 2) NOT NULL DEFAULT 0.00,
    status VARCHAR(20) DEFAULT 'pending',
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- Table: transaction_items
-- Description: Stores line items for each transaction
-- =====================================================
CREATE TABLE transaction_items (
    id INT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    transaction_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL,
    unit_price NUMERIC(10, 2) NOT NULL,
    line_total NUMERIC(12,2) GENERATED ALWAYS AS (quantity * unit_price) STORED
);

-- =====================================================
-- Table: inventory_movements
-- Description: Tracks all inventory movements for audit trail
-- =====================================================
CREATE TABLE inventory_movements (
    id INT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    product_id INT NOT NULL,
    warehouse_id INT NOT NULL,
    trans_id INT,
    movement_type VARCHAR(20) NOT NULL,
    quantity INT NOT NULL,
    movement_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    notes TEXT
);

-- Note: Constraints and indexes can be added by the application migrations if needed.
