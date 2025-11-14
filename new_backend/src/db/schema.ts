import { pgTable, serial, varchar, text, timestamp, decimal, integer, bigserial, boolean, date, pgEnum, index, primaryKey } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// =====================================================
// ENUMS
// =====================================================

export const partyTypeEnum = pgEnum('party_type_enum', ['customer', 'supplier', 'both']);
export const transactionTypeEnum = pgEnum('transaction_type_enum', ['sale', 'purchase', 'return', 'adjustment']);
export const transactionStatusEnum = pgEnum('transaction_status_enum', ['pending', 'completed', 'cancelled']);
export const movementTypeEnum = pgEnum('movement_type_enum', ['in', 'out', 'transfer', 'adjustment']);
export const userRoleEnum = pgEnum('user_role_enum', ['ADMIN', 'MANAGER', 'USER']);

// =====================================================
// TABLES
// =====================================================

export const users = pgTable('users', {
  id: bigserial('id', { mode: 'number' }).primaryKey(),
  username: varchar('username', { length: 50 }).notNull().unique(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  passwordHash: varchar('password_hash', { length: 255 }).notNull(),
  firstName: varchar('first_name', { length: 100 }),
  lastName: varchar('last_name', { length: 100 }),
  role: userRoleEnum('role').notNull().default('USER'),
  enabled: boolean('enabled').notNull().default(true),
  accountNonExpired: boolean('account_non_expired').notNull().default(true),
  accountNonLocked: boolean('account_non_locked').notNull().default(true),
  credentialsNonExpired: boolean('credentials_non_expired').notNull().default(true),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
  lastLogin: timestamp('last_login'),
}, (table) => ({
  emailIdx: index('idx_users_email').on(table.email),
  usernameIdx: index('idx_users_username').on(table.username),
}));

export const companies = pgTable('companies', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  address: text('address'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const warehouses = pgTable('warehouses', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  location: varchar('location', { length: 255 }),
  capacity: decimal('capacity', { precision: 10, scale: 2 }),
  companyId: integer('company_id').notNull().references(() => companies.id, { onDelete: 'cascade', onUpdate: 'cascade' }),
  createdAt: timestamp('created_at').defaultNow(),
}, (table) => ({
  companyIdx: index('idx_warehouse_company').on(table.companyId),
}));

export const parties = pgTable('parties', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  phone: varchar('phone', { length: 20 }),
  address: text('address'),
  partyType: partyTypeEnum('party_type').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
}, (table) => ({
  typeIdx: index('idx_party_type').on(table.partyType),
  emailIdx: index('idx_party_email').on(table.email),
}));

export const products = pgTable('products', {
  id: serial('id').primaryKey(),
  sku: varchar('sku', { length: 100 }).notNull().unique(),
  name: varchar('name', { length: 255 }).notNull(),
  description: text('description'),
  unitPrice: decimal('unit_price', { precision: 10, scale: 2 }).notNull(),
  unitOfMeasure: varchar('unit_of_measure', { length: 50 }),
  reorderLevel: integer('reorder_level').default(0),
  createdAt: timestamp('created_at').defaultNow(),
}, (table) => ({
  skuIdx: index('idx_product_sku').on(table.sku),
}));

export const inventory = pgTable('inventory', {
  productId: integer('product_id').notNull().references(() => products.id, { onDelete: 'cascade', onUpdate: 'cascade' }),
  warehouseId: integer('warehouse_id').notNull().references(() => warehouses.id, { onDelete: 'cascade', onUpdate: 'cascade' }),
  quantity: integer('quantity').notNull().default(0),
  lastUpdated: timestamp('last_updated').defaultNow(),
}, (table) => ({
  pk: primaryKey({ columns: [table.productId, table.warehouseId] }),
  warehouseIdx: index('idx_inventory_warehouse').on(table.warehouseId),
  productIdx: index('idx_inventory_product').on(table.productId),
}));

export const transactions = pgTable('transactions', {
  id: serial('id').primaryKey(),
  transactionType: transactionTypeEnum('transaction_type').notNull(),
  transactionDate: date('transaction_date').notNull(),
  partyId: integer('party_id').notNull().references(() => parties.id, { onDelete: 'restrict', onUpdate: 'cascade' }),
  totalAmount: decimal('total_amount', { precision: 12, scale: 2 }).notNull().default('0.00'),
  status: transactionStatusEnum('status').default('pending'),
  notes: text('notes'),
  createdAt: timestamp('created_at').defaultNow(),
}, (table) => ({
  partyIdx: index('idx_transaction_party').on(table.partyId),
  dateIdx: index('idx_transaction_date').on(table.transactionDate),
  typeIdx: index('idx_transaction_type').on(table.transactionType),
  statusIdx: index('idx_transaction_status').on(table.status),
}));

export const transactionItems = pgTable('transaction_items', {
  id: serial('id').primaryKey(),
  transactionId: integer('transaction_id').notNull().references(() => transactions.id, { onDelete: 'cascade', onUpdate: 'cascade' }),
  productId: integer('product_id').notNull().references(() => products.id, { onDelete: 'restrict', onUpdate: 'cascade' }),
  quantity: integer('quantity').notNull(),
  unitPrice: decimal('unit_price', { precision: 10, scale: 2 }).notNull(),
}, (table) => ({
  transactionIdx: index('idx_transitem_transaction').on(table.transactionId),
  productIdx: index('idx_transitem_product').on(table.productId),
}));

export const inventoryMovements = pgTable('inventory_movements', {
  id: serial('id').primaryKey(),
  productId: integer('product_id').notNull().references(() => products.id, { onDelete: 'restrict', onUpdate: 'cascade' }),
  warehouseId: integer('warehouse_id').notNull().references(() => warehouses.id, { onDelete: 'restrict', onUpdate: 'cascade' }),
  transId: integer('trans_id').references(() => transactions.id, { onDelete: 'set null', onUpdate: 'cascade' }),
  movementType: movementTypeEnum('movement_type').notNull(),
  quantity: integer('quantity').notNull(),
  movementDate: timestamp('movement_date').defaultNow(),
  notes: text('notes'),
}, (table) => ({
  productIdx: index('idx_movement_product').on(table.productId),
  warehouseIdx: index('idx_movement_warehouse').on(table.warehouseId),
  transactionIdx: index('idx_movement_transaction').on(table.transId),
  dateIdx: index('idx_movement_date').on(table.movementDate),
}));

// =====================================================
// RELATIONS
// =====================================================

export const companiesRelations = relations(companies, ({ many }) => ({
  warehouses: many(warehouses),
}));

export const warehousesRelations = relations(warehouses, ({ one, many }) => ({
  company: one(companies, {
    fields: [warehouses.companyId],
    references: [companies.id],
  }),
  inventory: many(inventory),
  inventoryMovements: many(inventoryMovements),
}));

export const partiesRelations = relations(parties, ({ many }) => ({
  transactions: many(transactions),
}));

export const productsRelations = relations(products, ({ many }) => ({
  inventory: many(inventory),
  transactionItems: many(transactionItems),
  inventoryMovements: many(inventoryMovements),
}));

export const inventoryRelations = relations(inventory, ({ one }) => ({
  product: one(products, {
    fields: [inventory.productId],
    references: [products.id],
  }),
  warehouse: one(warehouses, {
    fields: [inventory.warehouseId],
    references: [warehouses.id],
  }),
}));

export const transactionsRelations = relations(transactions, ({ one, many }) => ({
  party: one(parties, {
    fields: [transactions.partyId],
    references: [parties.id],
  }),
  items: many(transactionItems),
  inventoryMovements: many(inventoryMovements),
}));

export const transactionItemsRelations = relations(transactionItems, ({ one }) => ({
  transaction: one(transactions, {
    fields: [transactionItems.transactionId],
    references: [transactions.id],
  }),
  product: one(products, {
    fields: [transactionItems.productId],
    references: [products.id],
  }),
}));

export const inventoryMovementsRelations = relations(inventoryMovements, ({ one }) => ({
  product: one(products, {
    fields: [inventoryMovements.productId],
    references: [products.id],
  }),
  warehouse: one(warehouses, {
    fields: [inventoryMovements.warehouseId],
    references: [warehouses.id],
  }),
  transaction: one(transactions, {
    fields: [inventoryMovements.transId],
    references: [transactions.id],
  }),
}));
