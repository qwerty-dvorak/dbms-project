-- =====================================================
-- Inventory Management System Database Schema
-- =====================================================
-- Author: Vaidant Sharma (23BKT0016), Adheesh Garg (23BCT0122)
-- Course: BCSE302L - Database Systems
-- PostgreSQL Version for Docker initialization
-- =====================================================
-- NOTE: This file is for Docker initialization only.
-- The main application uses Flyway migrations in:
-- src/main/resources/db/migration/
-- =====================================================

-- This file is kept for Docker Compose initialization
-- but Flyway will manage the schema when the app runs.
-- You can either:
-- 1. Keep this empty and let Flyway handle everything, OR
-- 2. Keep a copy of the schema here for standalone DB testing

-- For now, we'll let Flyway handle schema creation
-- to maintain a single source of truth.

-- If you need to initialize a standalone PostgreSQL 
-- container without the Spring app, copy the content from:
-- src/main/resources/db/migration/V1__Initial_Schema.sql

