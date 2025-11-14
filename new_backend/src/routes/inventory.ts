import { Router } from 'express';
import { db } from '../db';
import { inventory, products } from '../db/schema';
import { eq, and, lt, sql } from 'drizzle-orm';
import { successResponse, errorResponse } from '../utils/response';
import { authenticate } from '../middleware/auth';

const router = Router();

// All routes require authentication
router.use(authenticate);

// Get all inventory
router.get('/', async (req, res) => {
  try {
    const allInventory = await db
      .select({
        productId: inventory.productId,
        warehouseId: inventory.warehouseId,
        quantity: inventory.quantity,
        lastUpdated: inventory.lastUpdated,
        productName: products.name,
        productSku: products.sku,
        reorderLevel: products.reorderLevel,
      })
      .from(inventory)
      .leftJoin(products, eq(inventory.productId, products.id));

    res.json(successResponse(allInventory, 'Inventory retrieved successfully'));
  } catch (error) {
    console.error('Get inventory error:', error);
    res.status(500).json(errorResponse('Internal server error'));
  }
});

// Get inventory by product
router.get('/product/:productId', async (req, res) => {
  try {
    const productId = parseInt(req.params.productId);

    const productInventory = await db
      .select()
      .from(inventory)
      .where(eq(inventory.productId, productId));

    res.json(successResponse(productInventory, 'Product inventory retrieved successfully'));
  } catch (error) {
    console.error('Get product inventory error:', error);
    res.status(500).json(errorResponse('Internal server error'));
  }
});

// Get inventory by warehouse
router.get('/warehouse/:warehouseId', async (req, res) => {
  try {
    const warehouseId = parseInt(req.params.warehouseId);

    const warehouseInventory = await db
      .select({
        productId: inventory.productId,
        warehouseId: inventory.warehouseId,
        quantity: inventory.quantity,
        lastUpdated: inventory.lastUpdated,
        productName: products.name,
        productSku: products.sku,
      })
      .from(inventory)
      .leftJoin(products, eq(inventory.productId, products.id))
      .where(eq(inventory.warehouseId, warehouseId));

    res.json(successResponse(warehouseInventory, 'Warehouse inventory retrieved successfully'));
  } catch (error) {
    console.error('Get warehouse inventory error:', error);
    res.status(500).json(errorResponse('Internal server error'));
  }
});

// Get low stock items
router.get('/low-stock', async (req, res) => {
  try {
    const lowStockItems = await db
      .select({
        productId: inventory.productId,
        warehouseId: inventory.warehouseId,
        quantity: inventory.quantity,
        lastUpdated: inventory.lastUpdated,
        productName: products.name,
        productSku: products.sku,
        reorderLevel: products.reorderLevel,
      })
      .from(inventory)
      .innerJoin(products, eq(inventory.productId, products.id))
      .where(sql`${inventory.quantity} <= ${products.reorderLevel}`);

    res.json(successResponse(lowStockItems, 'Low stock items retrieved successfully'));
  } catch (error) {
    console.error('Get low stock items error:', error);
    res.status(500).json(errorResponse('Internal server error'));
  }
});

// Update inventory
router.put('/', async (req, res) => {
  try {
    const { productId, warehouseId, quantity } = req.body;

    if (!productId || !warehouseId) {
      return res.status(400).json(errorResponse('Product ID and Warehouse ID are required'));
    }

    if (quantity === undefined || quantity < 0) {
      return res.status(400).json(errorResponse('Valid quantity is required (must be >= 0)'));
    }

    // Check if inventory record exists
    const [existing] = await db
      .select()
      .from(inventory)
      .where(and(eq(inventory.productId, productId), eq(inventory.warehouseId, warehouseId)))
      .limit(1);

    let result;
    if (existing) {
      // Update existing record
      [result] = await db
        .update(inventory)
        .set({ quantity, lastUpdated: new Date() })
        .where(and(eq(inventory.productId, productId), eq(inventory.warehouseId, warehouseId)))
        .returning();
    } else {
      // Create new record
      [result] = await db
        .insert(inventory)
        .values({ productId, warehouseId, quantity })
        .returning();
    }

    res.json(successResponse(result, 'Inventory updated successfully'));
  } catch (error) {
    console.error('Update inventory error:', error);
    res.status(500).json(errorResponse('Internal server error'));
  }
});

// Adjust inventory (add/subtract)
router.post('/adjust', async (req, res) => {
  try {
    const { productId, warehouseId, adjustment, notes } = req.body;

    if (!productId || !warehouseId) {
      return res.status(400).json(errorResponse('Product ID and Warehouse ID are required'));
    }

    if (adjustment === undefined || adjustment === 0) {
      return res.status(400).json(errorResponse('Non-zero adjustment value is required'));
    }

    // Get current inventory
    const [current] = await db
      .select()
      .from(inventory)
      .where(and(eq(inventory.productId, productId), eq(inventory.warehouseId, warehouseId)))
      .limit(1);

    const currentQuantity = current?.quantity || 0;
    const newQuantity = currentQuantity + adjustment;

    if (newQuantity < 0) {
      return res.status(400).json(errorResponse('Adjustment would result in negative inventory'));
    }

    let result;
    if (current) {
      [result] = await db
        .update(inventory)
        .set({ quantity: newQuantity, lastUpdated: new Date() })
        .where(and(eq(inventory.productId, productId), eq(inventory.warehouseId, warehouseId)))
        .returning();
    } else {
      [result] = await db
        .insert(inventory)
        .values({ productId, warehouseId, quantity: newQuantity })
        .returning();
    }

    res.json(successResponse({
      ...result,
      previousQuantity: currentQuantity,
      adjustment,
      notes,
    }, 'Inventory adjusted successfully'));
  } catch (error) {
    console.error('Adjust inventory error:', error);
    res.status(500).json(errorResponse('Internal server error'));
  }
});

export default router;
