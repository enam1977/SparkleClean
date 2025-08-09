-- Add missing columns to quotes table
ALTER TABLE quotes ADD COLUMN IF NOT EXISTS additional_services TEXT[] DEFAULT '{}';

-- Add missing columns to invoices table  
ALTER TABLE invoices ADD COLUMN IF NOT EXISTS additional_services TEXT[] DEFAULT '{}';

-- Update any existing records to have empty array for additional_services
UPDATE quotes SET additional_services = '{}' WHERE additional_services IS NULL;
UPDATE invoices SET additional_services = '{}' WHERE additional_services IS NULL;

-- Verify the columns were added
SELECT column_name, data_type, is_nullable, column_default 
FROM information_schema.columns 
WHERE table_name = 'quotes' AND column_name = 'additional_services';

SELECT column_name, data_type, is_nullable, column_default 
FROM information_schema.columns 
WHERE table_name = 'invoices' AND column_name = 'additional_services';
