SET DEFINE OFF;
-- Run as FOOD_RESCUE on XEPDB1:
-- sqlplus food_rescue/FoodRescue2026@localhost:1521/XEPDB1 @03_seed.sql

DELETE FROM rescue_audit_logs;
DELETE FROM food_listings;
DELETE FROM partner_ngos;
DELETE FROM users;

-- Demo password for all seed accounts is "demo1234" (SHA-256 hex)
INSERT INTO users (user_code, full_name, email, password_hash, role, organization_name, area)
VALUES ('USR-101', 'Aarav Menon', 'donor@foodrescue.org', 'd3ad9315b7be5dd53b31a273b3b3aba5defe700808305aa16a3062b76658a791', 'Donor', 'TechPark Grand Catering', 'Taramani, Chennai');

INSERT INTO users (user_code, full_name, email, password_hash, role, organization_name, area)
VALUES ('USR-202', 'Meera Sundaram', 'ngo@foodrescue.org', 'd3ad9315b7be5dd53b31a273b3b3aba5defe700808305aa16a3062b76658a791', 'NGO', 'Hope Haven Shelter', 'Velachery, Chennai');

INSERT INTO users (user_code, full_name, email, password_hash, role, organization_name, area)
VALUES ('USR-303', 'Arjun Krishnan', 'volunteer@foodrescue.org', 'd3ad9315b7be5dd53b31a273b3b3aba5defe700808305aa16a3062b76658a791', 'Volunteer', 'Chennai Food Fleet', 'Guindy, Chennai');

INSERT INTO users (user_code, full_name, email, password_hash, role, organization_name, area)
VALUES ('USR-001', 'Divya Lakshmi', 'admin@foodrescue.org', 'd3ad9315b7be5dd53b31a273b3b3aba5defe700808305aa16a3062b76658a791', 'Admin', 'Food Rescue Command Center', 'Central Ops');

INSERT INTO partner_ngos (ngo_code, name, area, capacity_meals, verified, contact_phone)
VALUES ('NGO-01', 'Hope Haven Shelter', 'Velachery', 250, 1, '+91 98400 11223');

INSERT INTO partner_ngos (ngo_code, name, area, capacity_meals, verified, contact_phone)
VALUES ('NGO-02', 'Anbagam Night Shelter', 'Anna Nagar', 300, 1, '+91 98400 44556');

INSERT INTO partner_ngos (ngo_code, name, area, capacity_meals, verified, contact_phone)
VALUES ('NGO-03', 'St. Joseph Youth Care Home', 'Nungambakkam', 180, 1, '+91 98400 77889');

INSERT INTO partner_ngos (ngo_code, name, area, capacity_meals, verified, contact_phone)
VALUES ('NGO-04', 'Seva Community Kitchen', 'Adyar', 400, 1, '+91 98400 99001');

INSERT INTO food_listings (batch_code, title, category, dietary, quantity_kg, estimated_meals, storage_condition, donor_name, donor_type, area, pickup_address, pickup_window, hours_remaining, status, hygiene_verified, notes, claimed_by, volunteer_name)
VALUES ('FR-1042', 'Corporate Buffet Surplus - Vegetable Biryani & Paneer Curry', 'Cooked Meals', 'Vegetarian', 38, 95, 'Hot (65C Insulated)', 'TechPark Grand Catering', 'Corporate Cafeteria', 'Tidel Park, Chennai', '4th Floor Service Bay, Tidel Park, Taramani', '1:30 PM - 3:15 PM', 2.2, 'Available', 1, 'Packed in food-grade stainless/foil trays. Serving spoons included.', NULL, NULL);

INSERT INTO food_listings (batch_code, title, category, dietary, quantity_kg, estimated_meals, storage_condition, donor_name, donor_type, area, pickup_address, pickup_window, hours_remaining, status, hygiene_verified, notes, claimed_by, volunteer_name)
VALUES ('FR-1041', 'Artisanal Sourdough, Multigrain Loaves & Croissants', 'Bakery', 'Vegetarian', 19, 52, 'Ambient (Sealed Crates)', 'Bakehouse & Co.', 'Bakery Chain', 'Adyar, Chennai', '18 Lattice Bridge Rd, Near Adyar Signal', '2:00 PM - 5:00 PM', 4.5, 'Available', 1, 'End-of-morning fresh batch, individually wrapped.', NULL, NULL);

INSERT INTO food_listings (batch_code, title, category, dietary, quantity_kg, estimated_meals, storage_condition, donor_name, donor_type, area, pickup_address, pickup_window, hours_remaining, status, hygiene_verified, notes, claimed_by, volunteer_name)
VALUES ('FR-1040', 'Fresh Farm Tomatoes, Spinach, Bananas & Potatoes', 'Fresh Produce', 'Vegan', 64, 140, 'Chilled (8C Cold Room)', 'GreenBasket Supermart', 'Supermarket', 'Velachery, Chennai', 'Loading Dock B, Phoenix Marketcity Annexe', '12:45 PM - 4:30 PM', 5.8, 'Claimed', 1, 'Cosmetically imperfect Grade-B produce, 100% fresh for community kitchens.', 'Hope Haven Shelter', 'Arjun Krishnan');

INSERT INTO food_listings (batch_code, title, category, dietary, quantity_kg, estimated_meals, storage_condition, donor_name, donor_type, area, pickup_address, pickup_window, hours_remaining, status, hygiene_verified, notes, claimed_by, volunteer_name)
VALUES ('FR-1039', 'Wedding Banquet Surplus - Rice, Sambar, Rasam & Payasam', 'Cooked Meals', 'Vegetarian', 72, 185, 'Hot (Insulated Cambros)', 'Sri Lakshmi Convention Hall', 'Event Venue', 'Anna Nagar, Chennai', '2nd Avenue Main Gate, Anna Nagar East', '1:00 PM - 2:30 PM', 1.6, 'In Transit', 1, 'Untouched reserve trays kept under temperature control.', 'Anbagam Night Shelter', 'Priya Dharshini');

INSERT INTO food_listings (batch_code, title, category, dietary, quantity_kg, estimated_meals, storage_condition, donor_name, donor_type, area, pickup_address, pickup_window, hours_remaining, status, hygiene_verified, notes, claimed_by, volunteer_name)
VALUES ('FR-1038', 'Packaged Yogurt Cups, UHT Milk Packs & Cheese Blocks', 'Dairy & Packaged', 'Vegetarian', 28, 70, 'Chilled (4C)', 'FreshMart Distribution Hub', 'Wholesale Depot', 'Guindy, Chennai', 'SIDCO Industrial Estate, Block 7, Guindy', '3:00 PM - 6:30 PM', 7.5, 'Available', 1, 'Short shelf-life (3 days remaining). Insulated van preferred.', NULL, NULL);

INSERT INTO food_listings (batch_code, title, category, dietary, quantity_kg, estimated_meals, storage_condition, donor_name, donor_type, area, pickup_address, pickup_window, hours_remaining, status, hygiene_verified, notes, claimed_by, volunteer_name)
VALUES ('FR-1037', 'Grilled Chicken Wraps & Herb Rice Bowls', 'Cooked Meals', 'Non-Vegetarian', 24, 60, 'Chilled (4C)', 'CloudKitchen Express', 'Restaurant', 'Nungambakkam, Chennai', '12 Khader Nawaz Khan Rd, Ground Floor Pickup', '12:30 PM - 2:15 PM', 1.8, 'Delivered', 1, 'Delivered safely to St. Joseph Youth Care Home.', 'St. Joseph Youth Care Home', 'Karthik Rajan');

COMMIT;

EXIT;

