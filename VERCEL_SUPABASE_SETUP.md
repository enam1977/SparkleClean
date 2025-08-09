# Supabase Database Setup for Vercel Deployment

Since your site is live on Vercel, follow these steps to set up your Supabase database.

## Step 1: Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Sign up or log in
3. Click "New Project"
4. Enter project details:
   - **Name**: `sparkle-clean-production`
   - **Database Password**: Create a strong password (save this!)
   - **Region**: Choose closest to your users
5. Click "Create new project"
6. Wait 1-2 minutes for setup

## Step 2: Get Your Credentials

1. In Supabase dashboard, go to **Settings** → **API**
2. Copy these values:
   - **Project URL**: `https://your-project-id.supabase.co`
   - **anon public key**: `eyJ...` (long string)

## Step 3: Add Environment Variables to Vercel

1. Go to your Vercel dashboard: [vercel.com/dashboard](https://vercel.com/dashboard)
2. Find your cleaning service project
3. Click on it to open project settings
4. Go to **Settings** → **Environment Variables**
5. Add these two variables:

   **Variable 1:**
   - Name: `NEXT_PUBLIC_SUPABASE_URL`
   - Value: `https://your-project-id.supabase.co` (your actual URL)
   - Environment: Production, Preview, Development (check all)

   **Variable 2:**
   - Name: `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - Value: `eyJ...` (your actual anon key)
   - Environment: Production, Preview, Development (check all)

6. Click **Save** for each variable

## Step 4: Redeploy Your Site

1. In your Vercel project dashboard
2. Go to **Deployments** tab
3. Click the **...** menu on the latest deployment
4. Click **Redeploy**
5. Wait for deployment to complete (2-3 minutes)

## Step 5: Create Database Tables

1. Back in Supabase dashboard, go to **SQL Editor**
2. Click **New Query**
3. Copy and paste this entire script:

\`\`\`sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create managers table
CREATE TABLE IF NOT EXISTS managers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(50),
    service_area VARCHAR(100) NOT NULL,
    zip_codes TEXT[] NOT NULL DEFAULT '{}',
    is_active BOOLEAN DEFAULT true,
    commission_rate DECIMAL(5,2) DEFAULT 15.00,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create cleaners table
CREATE TABLE IF NOT EXISTS cleaners (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(50),
    zip_codes TEXT[] NOT NULL DEFAULT '{}',
    is_active BOOLEAN DEFAULT true,
    rating DECIMAL(3,2) DEFAULT 5.0,
    completed_jobs INTEGER DEFAULT 0,
    manager_id UUID REFERENCES managers(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create promotions table
CREATE TABLE IF NOT EXISTS promotions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    code VARCHAR(50) UNIQUE NOT NULL,
    description TEXT NOT NULL,
    discount_type VARCHAR(20) NOT NULL CHECK (discount_type IN ('percentage', 'fixed')),
    discount_value DECIMAL(10,2) NOT NULL,
    min_order_amount DECIMAL(10,2) DEFAULT 0,
    max_uses INTEGER DEFAULT 100,
    current_uses INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    valid_from TIMESTAMP WITH TIME ZONE,
    valid_to TIMESTAMP WITH TIME ZONE,
    service_area VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create bookings table
CREATE TABLE IF NOT EXISTS bookings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_name VARCHAR(255) NOT NULL,
    customer_email VARCHAR(255) NOT NULL,
    customer_phone VARCHAR(50) NOT NULL,
    service_type VARCHAR(100) NOT NULL,
    property_type VARCHAR(100) NOT NULL,
    zip_code VARCHAR(10) NOT NULL,
    scheduled_date DATE NOT NULL,
    scheduled_time TIME NOT NULL,
    total_price DECIMAL(10,2) NOT NULL,
    status VARCHAR(50) DEFAULT 'pending',
    assigned_cleaner UUID REFERENCES cleaners(id) ON DELETE SET NULL,
    assigned_manager UUID REFERENCES managers(id) ON DELETE SET NULL,
    coupon_code VARCHAR(50),
    discount DECIMAL(10,2) DEFAULT 0,
    special_instructions TEXT,
    square_footage INTEGER,
    rooms JSONB,
    additional_services TEXT[],
    cleaning_frequency VARCHAR(50),
    cleaning_package VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create pricing_settings table
CREATE TABLE IF NOT EXISTS pricing_settings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    setting_type VARCHAR(100) NOT NULL,
    setting_key VARCHAR(100) NOT NULL,
    setting_value DECIMAL(10,2) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(setting_type, setting_key)
);

-- Create notification_settings table
CREATE TABLE IF NOT EXISTS notification_settings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    owner_email VARCHAR(255) NOT NULL,
    owner_phone VARCHAR(50),
    email_enabled BOOLEAN DEFAULT true,
    sms_enabled BOOLEAN DEFAULT true,
    auto_assign BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_cleaners_manager_id ON cleaners(manager_id);
CREATE INDEX IF NOT EXISTS idx_cleaners_zip_codes ON cleaners USING GIN(zip_codes);
CREATE INDEX IF NOT EXISTS idx_managers_service_area ON managers(service_area);
CREATE INDEX IF NOT EXISTS idx_managers_zip_codes ON managers USING GIN(zip_codes);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON bookings(status);
CREATE INDEX IF NOT EXISTS idx_bookings_scheduled_date ON bookings(scheduled_date);
CREATE INDEX IF NOT EXISTS idx_bookings_zip_code ON bookings(zip_code);
CREATE INDEX IF NOT EXISTS idx_promotions_code ON promotions(code);
CREATE INDEX IF NOT EXISTS idx_promotions_active ON promotions(is_active);

-- Create function to increment coupon usage
CREATE OR REPLACE FUNCTION increment_coupon_usage(coupon_code TEXT)
RETURNS VOID AS $$
BEGIN
    UPDATE promotions 
    SET current_uses = current_uses + 1,
        updated_at = NOW()
    WHERE code = UPPER(coupon_code) 
    AND is_active = true;
END;
$$ LANGUAGE plpgsql;

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers to automatically update updated_at
CREATE TRIGGER update_managers_updated_at BEFORE UPDATE ON managers
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_cleaners_updated_at BEFORE UPDATE ON cleaners
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_promotions_updated_at BEFORE UPDATE ON promotions
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_bookings_updated_at BEFORE UPDATE ON bookings
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_pricing_settings_updated_at BEFORE UPDATE ON pricing_settings
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_notification_settings_updated_at BEFORE UPDATE ON notification_settings
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
\`\`\`

4. Click **Run** (bottom right corner)
5. Wait for "Success. No rows returned" message

## Step 6: Add Default Data

1. Click **New Query** again in SQL Editor
2. Copy and paste this script:

\`\`\`sql
-- Insert default managers
INSERT INTO managers (id, name, email, phone, service_area, zip_codes, is_active, commission_rate) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'Jennifer Smith', 'jennifer.smith@cleaningservice.com', '+1234567800', 'houston', ARRAY['77001', '77002', '77003', '77004', '77005', '77006', '77007', '77008'], true, 15.00),
('550e8400-e29b-41d4-a716-446655440002', 'Robert Johnson', 'robert.johnson@cleaningservice.com', '+1234567801', 'dallas', ARRAY['75201', '75202', '75203', '75204', '75205', '75206', '75207', '75208'], true, 15.00),
('550e8400-e29b-41d4-a716-446655440003', 'Maria Garcia', 'maria.garcia@cleaningservice.com', '+1234567802', 'austin', ARRAY['78701', '78702', '78703', '78704', '78705', '78712', '78717', '78719'], true, 15.00),
('550e8400-e29b-41d4-a716-446655440004', 'David Martinez', 'david.martinez@cleaningservice.com', '+1234567803', 'san_antonio', ARRAY['78201', '78202', '78203', '78204', '78205', '78207', '78209', '78210'], true, 15.00)
ON CONFLICT (email) DO NOTHING;

-- Insert default cleaners
INSERT INTO cleaners (id, name, email, phone, zip_codes, is_active, rating, completed_jobs, manager_id) VALUES
('550e8400-e29b-41d4-a716-446655440011', 'Sarah Johnson', 'sarah@cleaningservice.com', '+1234567890', ARRAY['77001', '77002', '77003', '77004'], true, 4.9, 156, '550e8400-e29b-41d4-a716-446655440001'),
('550e8400-e29b-41d4-a716-446655440012', 'Mike Rodriguez', 'mike@cleaningservice.com', '+1234567891', ARRAY['77005', '77006', '77007', '77008'], true, 4.8, 142, '550e8400-e29b-41d4-a716-446655440001'),
('550e8400-e29b-41d4-a716-446655440013', 'Jessica Chen', 'jessica@cleaningservice.com', '+1234567892', ARRAY['75201', '75202', '75203', '75204'], true, 4.9, 89, '550e8400-e29b-41d4-a716-446655440002'),
('550e8400-e29b-41d4-a716-446655440014', 'Carlos Martinez', 'carlos@cleaningservice.com', '+1234567893', ARRAY['78701', '78702', '78703', '78704'], true, 4.7, 67, '550e8400-e29b-41d4-a716-446655440003'),
('550e8400-e29b-41d4-a716-446655440015', 'Amanda Wilson', 'amanda@cleaningservice.com', '+1234567894', ARRAY['78201', '78202', '78203', '78204'], true, 4.8, 45, '550e8400-e29b-41d4-a716-446655440004'),
('550e8400-e29b-41d4-a716-446655440016', 'Lisa Thompson', 'lisa@cleaningservice.com', '+1234567895', ARRAY['75205', '75206', '75207', '75208'], true, 4.6, 78, '550e8400-e29b-41d4-a716-446655440002')
ON CONFLICT (email) DO NOTHING;

-- Insert default promotions
INSERT INTO promotions (id, code, description, discount_type, discount_value, min_order_amount, max_uses, current_uses, is_active, service_area) VALUES
('550e8400-e29b-41d4-a716-446655440021', 'WELCOME20', '20% off your first cleaning service', 'percentage', 20, 100, 100, 0, true, NULL),
('550e8400-e29b-41d4-a716-446655440022', 'SAVE50', '$50 off orders over $300', 'fixed', 50, 300, 50, 0, true, NULL),
('550e8400-e29b-41d4-a716-446655440023', 'DALLAS25', '25% off for new Dallas customers', 'percentage', 25, 150, 200, 0, true, 'dallas'),
('550e8400-e29b-41d4-a716-446655440024', 'AUSTIN30', '$30 off Austin grand opening special', 'fixed', 30, 200, 100, 0, true, 'austin')
ON CONFLICT (code) DO NOTHING;

-- Insert default pricing settings
INSERT INTO pricing_settings (setting_type, setting_key, setting_value) VALUES
-- Residential Base Pricing
('residential_base', 'single_family', 118),
('residential_base', 'townhouse', 102),
('residential_base', 'apartment', 94),
('residential_base', 'condo', 98),
('residential_base', 'sqft_factor', 0.4),

-- Room Pricing
('room_pricing', 'living_room', 12),
('room_pricing', 'kitchen', 18),
('room_pricing', 'dining_room', 8),
('room_pricing', 'bedroom', 8),
('room_pricing', 'full_bathroom', 14),
('room_pricing', 'half_bathroom', 8),

-- Additional Services
('additional_services', 'oven', 26),
('additional_services', 'fridge', 20),
('additional_services', 'windows', 30),
('additional_services', 'carpet', 39),

-- City Multipliers
('city_multiplier', 'houston', 1.0),
('city_multiplier', 'dallas', 1.1),
('city_multiplier', 'austin', 1.15),
('city_multiplier', 'san_antonio', 0.95)
ON CONFLICT (setting_type, setting_key) DO NOTHING;

-- Insert default notification settings
INSERT INTO notification_settings (id, owner_email, owner_phone, email_enabled, sms_enabled, auto_assign) VALUES
('550e8400-e29b-41d4-a716-446655440031', 'owner@cleaningservice.com', '+1234567890', true, true, false)
ON CONFLICT (id) DO NOTHING;
\`\`\`

3. Click **Run**
4. Wait for success message

## Step 7: Verify Database Setup

1. In Supabase, go to **Table Editor**
2. You should see these tables with data:
   - `managers` (4 records)
   - `cleaners` (6 records)
   - `promotions` (4 records)
   - `pricing_settings` (19 records)
   - `notification_settings` (1 record)
   - `bookings` (empty, will fill as customers book)

## Step 8: Test Your Live Site

1. Go to your live Vercel URL: `https://your-site.vercel.app/admin`
2. Enter password: `SparkleAdmin2024!`
3. You should see:
   - ✅ Green "Database Connected" message
   - Dashboard with manager/cleaner counts
   - All tabs working (Managers, Cleaners, Promotions, etc.)

## Step 9: Test Booking Flow

1. Go to your main site: `https://your-site.vercel.app`
2. Click "Book Now" and complete a test booking
3. Check admin panel - the booking should appear in the Bookings tab

## Troubleshooting

### Still seeing "Database not configured"?
1. Double-check environment variables in Vercel
2. Make sure you redeployed after adding variables
3. Check that variable names are exactly:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### "Table does not exist" error?
1. Go back to Supabase SQL Editor
2. Run this to check if tables exist:
\`\`\`sql
SELECT table_name FROM information_schema.tables 
WHERE table_schema = 'public';
\`\`\`
3. If no tables, re-run the table creation script

### Environment variables not working?
1. In Vercel, make sure variables are set for all environments
2. Try redeploying: Vercel Dashboard → Deployments → Redeploy

## Security for Production

Once everything works, consider these security improvements:

1. **Change Admin Password**: Add this to Vercel environment variables:
   - Name: `NEXT_PUBLIC_ADMIN_PASSWORD`
   - Value: `YourSecurePassword123!`

2. **Enable Row Level Security** in Supabase:
   - Go to Authentication → Policies
   - Enable RLS on all tables
   - Create policies for admin access

3. **Custom Domain**: Set up a custom domain in Vercel for professional appearance

## Need Help?

If you encounter issues:
1. Check Vercel deployment logs
2. Check browser console for errors
3. Verify Supabase project is active
4. Make sure all SQL scripts ran successfully

Your admin panel should now work perfectly with your live Vercel deployment!
