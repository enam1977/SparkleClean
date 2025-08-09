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
('additional_services', 'blinds', 24),
('additional_services', 'spiders', 12),
('additional_services', 'floor', 32),

-- Commercial Base Pricing
('commercial_base', 'office', 150),
('commercial_base', 'retail', 120),
('commercial_base', 'restaurant', 180),
('commercial_base', 'warehouse', 200),
('commercial_base', 'sqft_factor', 0.25),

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
