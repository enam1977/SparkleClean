-- Drop existing quotes table if it exists (to fix any schema issues)
DROP TABLE IF EXISTS quotes CASCADE;

-- Create quotes table with all required columns
CREATE TABLE quotes (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    quote_number TEXT NOT NULL UNIQUE,
    customer_name TEXT NOT NULL,
    customer_email TEXT NOT NULL,
    customer_phone TEXT,
    customer_address TEXT,
    property_type TEXT NOT NULL,
    service_type TEXT NOT NULL DEFAULT 'Standard Cleaning',
    square_footage INTEGER,
    bedrooms INTEGER DEFAULT 0,
    full_bathrooms INTEGER DEFAULT 0,
    half_bathrooms INTEGER DEFAULT 0,
    other_rooms INTEGER DEFAULT 0,
    additional_services TEXT[] DEFAULT '{}',
    subtotal DECIMAL(10,2) NOT NULL DEFAULT 0,
    tax_amount DECIMAL(10,2) NOT NULL DEFAULT 0,
    total_amount DECIMAL(10,2) NOT NULL DEFAULT 0,
    is_tax_free BOOLEAN DEFAULT FALSE,
    notes TEXT,
    status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'sent', 'accepted', 'rejected', 'expired')),
    valid_until DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create trigger function for updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger for quotes table
CREATE TRIGGER update_quotes_updated_at 
    BEFORE UPDATE ON quotes 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Create indexes for better performance
CREATE INDEX idx_quotes_quote_number ON quotes(quote_number);
CREATE INDEX idx_quotes_customer_email ON quotes(customer_email);
CREATE INDEX idx_quotes_status ON quotes(status);
CREATE INDEX idx_quotes_created_at ON quotes(created_at DESC);

-- Insert a test quote to verify everything works
INSERT INTO quotes (
    quote_number,
    customer_name,
    customer_email,
    customer_phone,
    customer_address,
    property_type,
    service_type,
    square_footage,
    bedrooms,
    full_bathrooms,
    half_bathrooms,
    other_rooms,
    additional_services,
    subtotal,
    tax_amount,
    total_amount,
    is_tax_free,
    notes,
    status,
    valid_until
) VALUES (
    'QT-20241207-TEST',
    'Test Customer',
    'test@example.com',
    '+1234567890',
    '123 Test Street, Houston, TX 77001',
    'single',
    'Standard Cleaning',
    2500,
    3,
    2,
    1,
    1,
    ARRAY['windows', 'oven'],
    250.00,
    20.63,
    270.63,
    false,
    'This is a test quote to verify the table structure.',
    'draft',
    CURRENT_DATE + INTERVAL '30 days'
);

-- Verify the table was created successfully
SELECT 
    column_name, 
    data_type, 
    is_nullable,
    column_default
FROM information_schema.columns 
WHERE table_name = 'quotes' 
ORDER BY ordinal_position;

-- Show the test record
SELECT * FROM quotes WHERE quote_number = 'QT-20241207-TEST';
