import { Router } from 'express';
import { db } from '../db';
import { warehouses } from '../db/schema';
import { eq } from 'drizzle-orm';
import { successResponse, errorResponse } from '../utils/response';
import { authenticate } from '../middleware/auth';

const router = Router();

// All routes require authentication
router.use(authenticate);

// Get all warehouses
router.get('/', async (req, res) => {
  try {
    const allWarehouses = await db.select().from(warehouses);
    res.json(successResponse(allWarehouses, 'Warehouses retrieved successfully'));
  } catch (error) {
    console.error('Get warehouses error:', error);
    res.status(500).json(errorResponse('Internal server error'));
  }
});

// Get warehouses by company
router.get('/company/:companyId', async (req, res) => {
  try {
    const companyId = parseInt(req.params.companyId);
    const companyWarehouses = await db
      .select()
      .from(warehouses)
      .where(eq(warehouses.companyId, companyId));

    res.json(successResponse(companyWarehouses, 'Warehouses retrieved successfully'));
  } catch (error) {
    console.error('Get warehouses by company error:', error);
    res.status(500).json(errorResponse('Internal server error'));
  }
});

// Get warehouse by ID
router.get('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const [warehouse] = await db.select().from(warehouses).where(eq(warehouses.id, id)).limit(1);

    if (!warehouse) {
      return res.status(404).json(errorResponse('Warehouse not found'));
    }

    res.json(successResponse(warehouse, 'Warehouse retrieved successfully'));
  } catch (error) {
    console.error('Get warehouse error:', error);
    res.status(500).json(errorResponse('Internal server error'));
  }
});

// Create warehouse
router.post('/', async (req, res) => {
  try {
    const { name, location, capacity, companyId } = req.body;

    if (!name || name.trim().length === 0) {
      return res.status(400).json(errorResponse('Warehouse name is required'));
    }

    if (!companyId) {
      return res.status(400).json(errorResponse('Company ID is required'));
    }

    const [newWarehouse] = await db
      .insert(warehouses)
      .values({
        name: name.trim(),
        location,
        capacity: capacity ? capacity.toString() : null,
        companyId,
      })
      .returning();

    res.status(201).json(successResponse(newWarehouse, 'Warehouse created successfully'));
  } catch (error) {
    console.error('Create warehouse error:', error);
    res.status(500).json(errorResponse('Internal server error'));
  }
});

// Update warehouse
router.put('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { name, location, capacity, companyId } = req.body;

    if (!name || name.trim().length === 0) {
      return res.status(400).json(errorResponse('Warehouse name is required'));
    }

    const [updatedWarehouse] = await db
      .update(warehouses)
      .set({
        name: name.trim(),
        location,
        capacity: capacity ? capacity.toString() : null,
        companyId,
      })
      .where(eq(warehouses.id, id))
      .returning();

    if (!updatedWarehouse) {
      return res.status(404).json(errorResponse('Warehouse not found'));
    }

    res.json(successResponse(updatedWarehouse, 'Warehouse updated successfully'));
  } catch (error) {
    console.error('Update warehouse error:', error);
    res.status(500).json(errorResponse('Internal server error'));
  }
});

// Delete warehouse
router.delete('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    const [deletedWarehouse] = await db
      .delete(warehouses)
      .where(eq(warehouses.id, id))
      .returning();

    if (!deletedWarehouse) {
      return res.status(404).json(errorResponse('Warehouse not found'));
    }

    res.json(successResponse(null, 'Warehouse deleted successfully'));
  } catch (error) {
    console.error('Delete warehouse error:', error);
    res.status(500).json(errorResponse('Internal server error'));
  }
});

export default router;
