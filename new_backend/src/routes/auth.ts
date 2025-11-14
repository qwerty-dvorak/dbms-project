import { Router } from 'express';
import { db } from '../db';
import { users } from '../db/schema';
import { eq } from 'drizzle-orm';
import { comparePassword, generateToken, hashPassword } from '../utils/auth';
import { successResponse, errorResponse } from '../utils/response';
import { authenticate, AuthRequest } from '../middleware/auth';

const router = Router();

// Register endpoint
router.post('/register', async (req, res): Promise<void> => {
  try {
    const { username, email, password, firstName, lastName, role } = req.body;

    // Validate required fields
    if (!username || !email || !password) {
      res.status(400).json(errorResponse('Username, email, and password are required'));
      return;
    }

    // Check if user already exists
    const [existingUser] = await db.select().from(users).where(eq(users.email, email)).limit(1);
    
    if (existingUser) {
      res.status(409).json(errorResponse('User with this email already exists'));
      return;
    }

    // Check if username already exists
    const [existingUsername] = await db.select().from(users).where(eq(users.username, username)).limit(1);
    
    if (existingUsername) {
      res.status(409).json(errorResponse('Username already taken'));
      return;
    }

    // Hash password
    const passwordHash = await hashPassword(password);

    // Create user
    const [newUser] = await db.insert(users).values({
      username,
      email,
      passwordHash,
      firstName: firstName || null,
      lastName: lastName || null,
      role: role || 'USER',
      enabled: true,
      accountNonExpired: true,
      accountNonLocked: true,
      credentialsNonExpired: true,
    }).returning();

    // Generate token
    const token = generateToken({
      userId: newUser.id,
      email: newUser.email,
      role: newUser.role,
    });

    res.status(201).json(successResponse({
      token,
      user: {
        id: newUser.id,
        username: newUser.username,
        email: newUser.email,
        firstName: newUser.firstName,
        lastName: newUser.lastName,
        role: newUser.role,
        enabled: newUser.enabled,
      },
      message: 'Registration successful',
    }, 'User registered successfully'));
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json(errorResponse('Internal server error'));
  }
});

// Login endpoint
router.post('/login', async (req, res): Promise<void> => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json(errorResponse('Email and password are required'));
      return;
    }

    // Find user by email
    const [user] = await db.select().from(users).where(eq(users.email, email)).limit(1);

    if (!user) {
      res.status(401).json(errorResponse('Invalid credentials'));
      return;
    }

    // Verify password
    const isPasswordValid = await comparePassword(password, user.passwordHash);

    if (!isPasswordValid) {
      res.status(401).json(errorResponse('Invalid credentials'));
      return;
    }

    // Check if user is enabled
    if (!user.enabled) {
      res.status(403).json(errorResponse('Account is disabled'));
      return;
    }

    // Generate JWT token
    const token = generateToken({
      userId: user.id,
      email: user.email,
      role: user.role,
    });

    // Update last login
    await db.update(users).set({ lastLogin: new Date() }).where(eq(users.id, user.id));

    res.json(successResponse({
      token,
      email: user.email,
      username: user.username,
      role: user.role,
      message: 'Login successful',
    }, 'Authentication successful'));
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json(errorResponse('Internal server error'));
  }
});

// Validate token endpoint
router.get('/validate', authenticate, async (req: AuthRequest, res) => {
  try {
    if (!req.user) {
      return res.status(401).json(errorResponse('User not authenticated'));
    }

    // Fetch complete user data from database
    const [user] = await db.select().from(users).where(eq(users.id, req.user.userId)).limit(1);

    if (!user) {
      return res.status(404).json(errorResponse('User not found'));
    }

    return res.json(successResponse({
      valid: true,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        enabled: user.enabled,
        accountNonExpired: user.accountNonExpired,
        accountNonLocked: user.accountNonLocked,
        credentialsNonExpired: user.credentialsNonExpired,
      },
    }, 'Token is valid'));
  } catch (error) {
    console.error('Validate error:', error);
    return res.status(500).json(errorResponse('Internal server error'));
  }
});

export default router;
