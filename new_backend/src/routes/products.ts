import { Router } from 'express';
import { db } from '../db';
import { products } from '../db/schema';
import { eq, like } from 'drizzle-orm';
import { successResponse, errorResponse } from '../utils/response';
import { authenticate } from '../middleware/auth';

const router = Router();

// All routes require authentication
router.use(authenticate);

// Get all products
router.get('/', async (req, res) => {
  try {
    const allProducts = await db.select().from(products);
    res.json(successResponse(allProducts, 'Products retrieved successfully'));
  } catch (error) {
    console.error('Get products error:', error);
    res.status(500).json(errorResponse('Internal server error'));
  }
});

// Get product by ID
router.get('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const [product] = await db.select().from(products).where(eq(products.id, id)).limit(1);

    if (!product) {
      return res.status(404).json(errorResponse('Product not found'));
    }

    res.json(successResponse(product, 'Product retrieved successfully'));
  } catch (error) {
    console.error('Get product error:', error);
    res.status(500).json(errorResponse('Internal server error'));
  }
});

// Get product by SKU
router.get('/sku/:sku', async (req, res) => {
  try {
    const { sku } = req.params;
    const [product] = await db.select().from(products).where(eq(products.sku, sku)).limit(1);

    if (!product) {
      return res.status(404).json(errorResponse('Product not found'));
    }

    res.json(successResponse(product, 'Product retrieved successfully'));
  } catch (error) {
    console.error('Get product by SKU error:', error);
    res.status(500).json(errorResponse('Internal server error'));
  }
});

// Search products by name
router.get('/search', async (req, res) => {
  try {
    const { name } = req.query;

    if (!name) {
      return res.status(400).json(errorResponse('Name query parameter is required'));
    }

    const results = await db
      .select()
      .from(products)
      .where(like(products.name, `%${name}%`));

    res.json(successResponse(results, 'Search completed successfully'));
  } catch (error) {
    console.error('Search products error:', error);
    res.status(500).json(errorResponse('Internal server error'));
  }
});

// Create product
router.post('/', async (req, res) => {
  try {
    const { sku, name, description, unitPrice, unitOfMeasure, reorderLevel } = req.body;

    if (!sku || sku.trim().length === 0) {
      return res.status(400).json(errorResponse('SKU is required'));
    }

    if (!name || name.trim().length === 0) {
      return res.status(400).json(errorResponse('Product name is required'));
    }

    if (!unitPrice || parseFloat(unitPrice) < 0) {
      return res.status(400).json(errorResponse('Valid unit price is required'));
    }

    const [newProduct] = await db
      .insert(products)
      .values({
        sku: sku.trim(),
        name: name.trim(),
        description,
        unitPrice: unitPrice.toString(),
        unitOfMeasure,
        reorderLevel: reorderLevel || 0,
      })
      .returning();

    res.status(201).json(successResponse(newProduct, 'Product created successfully'));
  } catch (error) {
    console.error('Create product error:', error);
    res.status(500).json(errorResponse('Internal server error'));
  }
});

// Update product
router.put('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { sku, name, description, unitPrice, unitOfMeasure, reorderLevel } = req.body;

    if (!name || name.trim().length === 0) {
      return res.status(400).json(errorResponse('Product name is required'));
    }

    if (!unitPrice || parseFloat(unitPrice) < 0) {
      return res.status(400).json(errorResponse('Valid unit price is required'));
    }

    const [updatedProduct] = await db
      .update(products)
      .set({
        sku: sku?.trim(),
        name: name.trim(),
        description,
        unitPrice: unitPrice.toString(),
        unitOfMeasure,
        reorderLevel: reorderLevel || 0,
      })
      .where(eq(products.id, id))
      .returning();

    if (!updatedProduct) {
      return res.status(404).json(errorResponse('Product not found'));
    }

    res.json(successResponse(updatedProduct, 'Product updated successfully'));
  } catch (error) {
    console.error('Update product error:', error);
    res.status(500).json(errorResponse('Internal server error'));
  }
});

// Delete product
router.delete('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    const [deletedProduct] = await db
      .delete(products)
      .where(eq(products.id, id))
      .returning();

    if (!deletedProduct) {
      return res.status(404).json(errorResponse('Product not found'));
    }

    res.json(successResponse(null, 'Product deleted successfully'));
  } catch (error) {
    console.error('Delete product error:', error);
    res.status(500).json(errorResponse('Internal server error'));
  }
});

export default router;
