  import 'dotenv/config';
import { db } from './src/db';
import { users } from './src/db/schema';
import { eq } from 'drizzle-orm';
import { hashPassword } from './src/utils/auth';

async function seedAdmin() {
  try {
    console.log('🔍 Checking for seed users...');

    // Define users to ensure exist in DB
    const seedUsers = [
      {
        username: 'admin',
        email: 'admin@inventra.com',
        password: 'admin123',
        firstName: 'Admin',
        lastName: 'User',
        role: 'ADMIN',
      },
      {
        username: 'manager',
        email: 'manager@inventra.com',
        password: 'manager123',
        firstName: 'Manager',
        lastName: 'User',
        role: 'MANAGER',
      },
      {
        username: 'jdoe',
        email: 'jdoe@example.com',
        password: 'user123',
        firstName: 'John',
        lastName: 'Doe',
        role: 'USER',
      },
      {
        username: 'asmith',
        email: 'asmith@example.com',
        password: 'user123',
        firstName: 'Alice',
        lastName: 'Smith',
        role: 'USER',
      },
    ];

    for (const u of seedUsers) {
      // Check if user exists by email
      const [existing] = await db
        .select()
        .from(users)
        .where(eq(users.email, u.email))
        .limit(1);

      if (existing) {
        console.log(`✅ User already exists: ${existing.email} (${existing.username}, role=${existing.role})`);
        continue;
      }

      console.log(`❌ User not found. Creating: ${u.email}`);
      const passwordHash = await hashPassword(u.password);

      const [newUser] = await db.insert(users).values({
        username: u.username,
        email: u.email,
        passwordHash,
        firstName: u.firstName,
        lastName: u.lastName,
        role: u.role,
        enabled: true,
        accountNonExpired: true,
        accountNonLocked: true,
        credentialsNonExpired: true,
      } as any).returning();

      console.log(`✅ Created user: ${newUser.email} (${newUser.username}, role=${newUser.role}) - Password: ${u.password}`);
    }
    
  } catch (error) {
    console.error('❌ Error:', error);
    throw error;
  } finally {
    process.exit(0);
  }
}

seedAdmin();
