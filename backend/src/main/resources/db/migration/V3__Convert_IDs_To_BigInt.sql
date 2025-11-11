-- =====================================================
-- Migration V2: Convert all ID columns from INT to BIGINT
-- =====================================================
-- This migration converts all primary key and foreign key 
-- columns from INT/SERIAL to BIGINT/BIGSERIAL to match
-- JPA entity definitions using Long type
-- =====================================================

-- Step 1: Drop all foreign key constraints
ALTER TABLE warehouses DROP CONSTRAINT IF EXISTS fk_warehouse_company;
ALTER TABLE inventory DROP CONSTRAINT IF EXISTS fk_inventory_product;
ALTER TABLE inventory DROP CONSTRAINT IF EXISTS fk_inventory_warehouse;
ALTER TABLE transactions DROP CONSTRAINT IF EXISTS fk_transaction_party;
ALTER TABLE transaction_items DROP CONSTRAINT IF EXISTS fk_transitem_transaction;
ALTER TABLE transaction_items DROP CONSTRAINT IF EXISTS fk_transitem_product;
ALTER TABLE inventory_movements DROP CONSTRAINT IF EXISTS fk_movement_product;
ALTER TABLE inventory_movements DROP CONSTRAINT IF EXISTS fk_movement_warehouse;
ALTER TABLE inventory_movements DROP CONSTRAINT IF EXISTS fk_movement_transaction;

-- Step 2: Convert primary keys from SERIAL to BIGSERIAL
-- Note: SERIAL is actually INT with sequence, so we need to change the column type

-- Companies table
ALTER TABLE companies 
    ALTER COLUMN id TYPE BIGINT;

-- Warehouses table
ALTER TABLE warehouses 
    ALTER COLUMN id TYPE BIGINT,
    ALTER COLUMN company_id TYPE BIGINT;

-- Parties table
ALTER TABLE parties 
    ALTER COLUMN id TYPE BIGINT;

-- Products table
ALTER TABLE products 
    ALTER COLUMN id TYPE BIGINT;

-- Inventory table (composite key)
ALTER TABLE inventory 
    ALTER COLUMN product_id TYPE BIGINT,
    ALTER COLUMN warehouse_id TYPE BIGINT;

-- Transactions table
ALTER TABLE transactions 
    ALTER COLUMN id TYPE BIGINT,
    ALTER COLUMN party_id TYPE BIGINT;

-- Transaction items table
ALTER TABLE transaction_items 
    ALTER COLUMN id TYPE BIGINT,
    ALTER COLUMN transaction_id TYPE BIGINT,
    ALTER COLUMN product_id TYPE BIGINT;

-- Inventory movements table
ALTER TABLE inventory_movements 
    ALTER COLUMN id TYPE BIGINT,
    ALTER COLUMN product_id TYPE BIGINT,
    ALTER COLUMN warehouse_id TYPE BIGINT,
    ALTER COLUMN trans_id TYPE BIGINT;

-- Step 3: Recreate all foreign key constraints
ALTER TABLE warehouses 
    ADD CONSTRAINT fk_warehouse_company 
        FOREIGN KEY (company_id) 
        REFERENCES companies(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE;

ALTER TABLE inventory 
    ADD CONSTRAINT fk_inventory_product 
        FOREIGN KEY (product_id) 
        REFERENCES products(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE;

ALTER TABLE inventory 
    ADD CONSTRAINT fk_inventory_warehouse 
        FOREIGN KEY (warehouse_id) 
        REFERENCES warehouses(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE;

ALTER TABLE transactions 
    ADD CONSTRAINT fk_transaction_party 
        FOREIGN KEY (party_id) 
        REFERENCES parties(id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE;

ALTER TABLE transaction_items 
    ADD CONSTRAINT fk_transitem_transaction 
        FOREIGN KEY (transaction_id) 
        REFERENCES transactions(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE;

ALTER TABLE transaction_items 
    ADD CONSTRAINT fk_transitem_product 
        FOREIGN KEY (product_id) 
        REFERENCES products(id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE;

ALTER TABLE inventory_movements 
    ADD CONSTRAINT fk_movement_product 
        FOREIGN KEY (product_id) 
        REFERENCES products(id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE;

ALTER TABLE inventory_movements 
    ADD CONSTRAINT fk_movement_warehouse 
        FOREIGN KEY (warehouse_id) 
        REFERENCES warehouses(id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE;

ALTER TABLE inventory_movements 
    ADD CONSTRAINT fk_movement_transaction 
        FOREIGN KEY (trans_id) 
        REFERENCES transactions(id)
        ON DELETE SET NULL
        ON UPDATE CASCADE;

-- =====================================================
-- END OF MIGRATION V2
-- =====================================================
