import { Router } from 'express';
import { db } from '../db';
import { companies } from '../db/schema';
import { eq, like } from 'drizzle-orm';
import { successResponse, errorResponse } from '../utils/response';
import { authenticate } from '../middleware/auth';

const router = Router();

// All routes require authentication
router.use(authenticate);

// Get all companies
router.get('/', async (req, res) => {
  try {
    const allCompanies = await db.select().from(companies);
    res.json(successResponse(allCompanies, 'Companies retrieved successfully'));
  } catch (error) {
    console.error('Get companies error:', error);
    res.status(500).json(errorResponse('Internal server error'));
  }
});

// Get company by ID
router.get('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const [company] = await db.select().from(companies).where(eq(companies.id, id)).limit(1);

    if (!company) {
      return res.status(404).json(errorResponse('Company not found'));
    }

    res.json(successResponse(company, 'Company retrieved successfully'));
  } catch (error) {
    console.error('Get company error:', error);
    res.status(500).json(errorResponse('Internal server error'));
  }
});

// Search companies by name
router.get('/search', async (req, res) => {
  try {
    const { name } = req.query;

    if (!name) {
      return res.status(400).json(errorResponse('Name query parameter is required'));
    }

    const results = await db
      .select()
      .from(companies)
      .where(like(companies.name, `%${name}%`));

    res.json(successResponse(results, 'Search completed successfully'));
  } catch (error) {
    console.error('Search companies error:', error);
    res.status(500).json(errorResponse('Internal server error'));
  }
});

// Create company
router.post('/', async (req, res) => {
  try {
    const { name, address } = req.body;

    if (!name || name.trim().length === 0) {
      return res.status(400).json(errorResponse('Company name is required'));
    }

    const [newCompany] = await db
      .insert(companies)
      .values({ name: name.trim(), address })
      .returning();

    res.status(201).json(successResponse(newCompany, 'Company created successfully'));
  } catch (error) {
    console.error('Create company error:', error);
    res.status(500).json(errorResponse('Internal server error'));
  }
});

// Update company
router.put('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { name, address } = req.body;

    if (!name || name.trim().length === 0) {
      return res.status(400).json(errorResponse('Company name is required'));
    }

    const [updatedCompany] = await db
      .update(companies)
      .set({ name: name.trim(), address })
      .where(eq(companies.id, id))
      .returning();

    if (!updatedCompany) {
      return res.status(404).json(errorResponse('Company not found'));
    }

    res.json(successResponse(updatedCompany, 'Company updated successfully'));
  } catch (error) {
    console.error('Update company error:', error);
    res.status(500).json(errorResponse('Internal server error'));
  }
});

// Delete company
router.delete('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    const [deletedCompany] = await db
      .delete(companies)
      .where(eq(companies.id, id))
      .returning();

    if (!deletedCompany) {
      return res.status(404).json(errorResponse('Company not found'));
    }

    res.json(successResponse(null, 'Company deleted successfully'));
  } catch (error) {
    console.error('Delete company error:', error);
    res.status(500).json(errorResponse('Internal server error'));
  }
});

export default router;
