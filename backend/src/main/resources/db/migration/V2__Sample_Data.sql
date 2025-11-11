DO $$
BEGIN
	IF EXISTS (SELECT 1 FROM parties WHERE email = 'john@example.com') THEN
		RAISE NOTICE 'Sample data already present, skipping V2__Sample_Data.';
	ELSE
		-- Insert sample companies
		INSERT INTO companies (name, address) VALUES
		('Acme Corporation', '123 Business St, New York, NY 10001'),
		('TechStart Inc', '456 Innovation Ave, San Francisco, CA 94105'),
		('Global Traders', '789 Commerce Blvd, Chicago, IL 60601');

		-- Insert sample warehouses
		INSERT INTO warehouses (name, location, capacity, company_id) VALUES
		('Main Warehouse', 'New York', 10000.00, 1),
		('West Coast Hub', 'San Francisco', 8000.00, 2),
		('Central Distribution', 'Chicago', 12000.00, 3),
		('Secondary Storage', 'New York', 5000.00, 1);

		-- Insert sample parties (customers and suppliers)
		INSERT INTO parties (name, email, phone, address, party_type) VALUES
		('John Doe Enterprises', 'john@example.com', '+1-555-0101', '100 Customer Lane', 'customer'),
		('Jane Smith Supplies', 'jane@example.com', '+1-555-0102', '200 Supplier Road', 'supplier'),
		('ABC Trading Co', 'abc@example.com', '+1-555-0103', '300 Trade Street', 'both'),
		('XYZ Corporation', 'xyz@example.com', '+1-555-0104', '400 Corp Avenue', 'customer'),
		('Global Parts Supply', 'parts@example.com', '+1-555-0105', '500 Parts Way', 'supplier'),
		('Admin User', 'admin@inventra.com', '+1-555-9999', '1 Admin Plaza', 'both'),
		('Test Customer', 'customer@test.com', '+1-555-1111', '10 Test Street', 'customer'),
		('Test Supplier', 'supplier@test.com', '+1-555-2222', '20 Test Avenue', 'supplier');

		-- Insert sample products
		INSERT INTO products (sku, name, description, unit_price, unit_of_measure, reorder_level) VALUES
		('PROD-001', 'Laptop Computer', 'High-performance business laptop', 999.99, 'unit', 10),
		('PROD-002', 'Office Chair', 'Ergonomic office chair', 299.99, 'unit', 20),
		('PROD-003', 'Desk Lamp', 'LED desk lamp with adjustable brightness', 49.99, 'unit', 50),
		('PROD-004', 'USB Cable', 'USB-C to USB-A cable, 6ft', 12.99, 'unit', 100),
		('PROD-005', 'Wireless Mouse', 'Bluetooth wireless mouse', 29.99, 'unit', 75),
		('PROD-006', 'Keyboard', 'Mechanical keyboard with RGB lighting', 129.99, 'unit', 30),
		('PROD-007', 'Monitor Stand', 'Adjustable monitor stand', 79.99, 'unit', 25),
		('PROD-008', 'Notebook Pack', 'Pack of 5 ruled notebooks', 15.99, 'pack', 60);

		-- Insert sample inventory
		INSERT INTO inventory (product_id, warehouse_id, quantity) VALUES
		(1, 1, 50),
		(1, 2, 30),
		(2, 1, 100),
		(2, 3, 75),
		(3, 1, 200),
		(3, 2, 150),
		(4, 1, 500),
		(4, 2, 300),
		(5, 1, 250),
		(5, 3, 180),
		(6, 1, 80),
		(7, 2, 60),
		(8, 1, 300),
		(8, 3, 250);

		-- Insert sample transactions
		INSERT INTO transactions (transaction_type, transaction_date, party_id, total_amount, status, notes) VALUES
		('purchase', '2025-10-15', 2, 25000.00, 'completed', 'Initial inventory purchase'),
		('sale', '2025-10-20', 1, 3599.93, 'completed', 'Corporate order for laptops'),
		('sale', '2025-10-25', 4, 899.94, 'pending', 'Office supplies order'),
		('purchase', '2025-11-01', 5, 5000.00, 'completed', 'Restocking keyboards and mice'),
		('return', '2025-11-05', 1, 299.99, 'completed', 'Defective office chair return');

		-- Insert sample transaction items
		INSERT INTO transaction_items (transaction_id, product_id, quantity, unit_price) VALUES
		(1, 1, 20, 999.99),
		(1, 2, 30, 299.99),
		(1, 6, 15, 129.99),
		(2, 1, 3, 999.99),
		(2, 5, 4, 29.99),
		(3, 3, 10, 49.99),
		(3, 4, 20, 12.99),
		(3, 8, 5, 15.99),
		(4, 5, 50, 29.99),
		(4, 6, 20, 129.99),
		(5, 2, 1, 299.99);

		-- Insert sample inventory movements
		INSERT INTO inventory_movements (product_id, warehouse_id, trans_id, movement_type, quantity, notes) VALUES
		(1, 1, 1, 'in', 20, 'Purchase order received'),
		(2, 1, 1, 'in', 30, 'Purchase order received'),
		(6, 1, 1, 'in', 15, 'Purchase order received'),
		(1, 1, 2, 'out', 3, 'Sale to customer'),
		(5, 1, 2, 'out', 4, 'Sale to customer'),
		(3, 1, 3, 'out', 10, 'Sale to customer'),
		(4, 1, 3, 'out', 20, 'Sale to customer'),
		(5, 1, 4, 'in', 50, 'Restock from supplier'),
		(6, 1, 4, 'in', 20, 'Restock from supplier'),
		(2, 1, 5, 'in', 1, 'Customer return');
	END IF;
END $$;

--- =====================================================
--- END OF SAMPLE DATA
--- =====================================================
