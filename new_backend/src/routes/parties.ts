import { Router } from 'express';
import { db } from '../db';
import { parties } from '../db/schema';
import { eq } from 'drizzle-orm';
import { successResponse, errorResponse } from '../utils/response';
import { authenticate } from '../middleware/auth';

const router = Router();

// All routes require authentication
router.use(authenticate);

// Get all parties
router.get('/', async (req, res) => {
  try {
    const allParties = await db.select().from(parties);
    res.json(successResponse(allParties, 'Parties retrieved successfully'));
  } catch (error) {
    console.error('Get parties error:', error);
    res.status(500).json(errorResponse('Internal server error'));
  }
});

// Get party by ID
router.get('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const [party] = await db.select().from(parties).where(eq(parties.id, id)).limit(1);

    if (!party) {
      return res.status(404).json(errorResponse('Party not found'));
    }

    res.json(successResponse(party, 'Party retrieved successfully'));
  } catch (error) {
    console.error('Get party error:', error);
    res.status(500).json(errorResponse('Internal server error'));
  }
});

// Get parties by type
router.get('/type/:type', async (req, res) => {
  try {
    const { type } = req.params;

    if (!['customer', 'supplier', 'both'].includes(type)) {
      return res.status(400).json(errorResponse('Invalid party type. Must be customer, supplier, or both'));
    }

    const filteredParties = await db
      .select()
      .from(parties)
      .where(eq(parties.partyType, type as 'customer' | 'supplier' | 'both'));

    res.json(successResponse(filteredParties, 'Parties retrieved successfully'));
  } catch (error) {
    console.error('Get parties by type error:', error);
    res.status(500).json(errorResponse('Internal server error'));
  }
});

// Create party
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, address, partyType } = req.body;

    if (!name || name.trim().length === 0) {
      return res.status(400).json(errorResponse('Party name is required'));
    }

    if (!email || !email.match(/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/)) {
      return res.status(400).json(errorResponse('Valid email is required'));
    }

    if (!partyType || !['customer', 'supplier', 'both'].includes(partyType)) {
      return res.status(400).json(errorResponse('Valid party type is required (customer, supplier, or both)'));
    }

    const [newParty] = await db
      .insert(parties)
      .values({
        name: name.trim(),
        email: email.toLowerCase().trim(),
        phone,
        address,
        partyType,
      })
      .returning();

    res.status(201).json(successResponse(newParty, 'Party created successfully'));
  } catch (error) {
    console.error('Create party error:', error);
    if ((error as any).code === '23505') { // Unique constraint violation
      res.status(409).json(errorResponse('Email already exists'));
    } else {
      res.status(500).json(errorResponse('Internal server error'));
    }
  }
});

// Update party
router.put('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { name, email, phone, address, partyType } = req.body;

    if (!name || name.trim().length === 0) {
      return res.status(400).json(errorResponse('Party name is required'));
    }

    if (!email || !email.match(/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/)) {
      return res.status(400).json(errorResponse('Valid email is required'));
    }

    if (!partyType || !['customer', 'supplier', 'both'].includes(partyType)) {
      return res.status(400).json(errorResponse('Valid party type is required (customer, supplier, or both)'));
    }

    const [updatedParty] = await db
      .update(parties)
      .set({
        name: name.trim(),
        email: email.toLowerCase().trim(),
        phone,
        address,
        partyType,
      })
      .where(eq(parties.id, id))
      .returning();

    if (!updatedParty) {
      return res.status(404).json(errorResponse('Party not found'));
    }

    res.json(successResponse(updatedParty, 'Party updated successfully'));
  } catch (error) {
    console.error('Update party error:', error);
    if ((error as any).code === '23505') {
      res.status(409).json(errorResponse('Email already exists'));
    } else {
      res.status(500).json(errorResponse('Internal server error'));
    }
  }
});

// Delete party
router.delete('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    const [deletedParty] = await db
      .delete(parties)
      .where(eq(parties.id, id))
      .returning();

    if (!deletedParty) {
      return res.status(404).json(errorResponse('Party not found'));
    }

    res.json(successResponse(null, 'Party deleted successfully'));
  } catch (error) {
    console.error('Delete party error:', error);
    res.status(500).json(errorResponse('Internal server error'));
  }
});

export default router;
