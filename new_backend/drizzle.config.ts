import { defineConfig } from 'drizzle-kit';

export default defineConfig({
    schema: './src/db/schema.ts',
    out: './drizzle',
    driver: 'pglite',
    dbCredentials: {
        url: process.env.DATABASE_URL || 'postgresql://postgres:password@localhost:5432/defaultdb',
    },
    verbose: true,
    strict: true,
    dialect: 'postgresql'
});
