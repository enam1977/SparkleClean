-- Add missing columns to quotes table
ALTER TABLE quotes 
ADD COLUMN IF NOT EXISTS authorized_signature VARCHAR(255),
ADD COLUMN IF NOT EXISTS scope_of_work TEXT,
ADD COLUMN IF NOT EXISTS customer_id VARCHAR(100),
ADD COLUMN IF NOT EXISTS items JSONB DEFAULT '[]'::jsonb;

-- Update the quotes table to ensure all columns exist
-- This script is safe to run multiple times due to IF NOT EXISTS
