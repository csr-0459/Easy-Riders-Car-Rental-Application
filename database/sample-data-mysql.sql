-- ============================================================
-- Easy Riders Car Rental - Sample Fleet Data (MySQL)
-- Note: User accounts (with BCrypt-hashed passwords) and demo
-- bookings are automatically seeded by DataInitializer.java
-- on application startup when easyriders.seed.enabled=true.
-- ============================================================

USE easy_riders;

INSERT IGNORE INTO cars (
    brand, model, model_year, category, transmission, fuel_type,
    seats, license_plate, price_per_day, location, image_url, available, description
) VALUES
('Toyota', 'Fortuner Legender', 2024, 'SUV', 'Automatic', 'Diesel', 7,
 'ER-SUV-1001', 115.00, 'Downtown Hub', '/images/cars/suv.svg', 1,
 'Spacious 7-seater SUV with panoramic visibility, adaptive cruise control, and generous luggage capacity for family road trips.'),
('Honda', 'Civic Touring', 2024, 'Sedan', 'Automatic', 'Petrol', 5,
 'ER-SED-2042', 68.00, 'Airport Terminal 1', '/images/cars/sedan.svg', 1,
 'Smooth, fuel-efficient executive sedan featuring leather seats, Apple CarPlay, and advanced driver assistance.'),
('Tesla', 'Model 3 Long Range', 2025, 'Electric', 'Automatic', 'Electric', 5,
 'ER-ELC-3088', 105.00, 'Tech Park Station', '/images/cars/electric.svg', 1,
 'Zero-emission electric ride with instant acceleration, autopilot highway assist, and fast-charging support.'),
('BMW', '5 Series 530i', 2024, 'Luxury', 'Automatic', 'Petrol', 5,
 'ER-LUX-4015', 165.00, 'Downtown Hub', '/images/cars/luxury.svg', 1,
 'Premium business-class comfort with Harman Kardon audio, ambient cabin lighting, and dynamic sport handling.'),
('Volkswagen', 'Polo GT', 2023, 'Hatchback', 'Manual', 'Petrol', 5,
 'ER-HAT-5021', 42.00, 'Central Railway Station', '/images/cars/hatchback.svg', 1,
 'Nimble city hatchback ideal for daily commutes, easy parking, and zippy highway weekend getaways.'),
('Ford', 'Mustang Convertible', 2024, 'Convertible', 'Automatic', 'Petrol', 4,
 'ER-CNV-6090', 149.00, 'Coastal Marina', '/images/cars/convertible.svg', 1,
 'Head-turning open-top cruiser built for scenic coastal drives and unforgettable weekend escapes.'),
('Hyundai', 'Creta SX', 2024, 'SUV', 'Automatic', 'Petrol', 5,
 'ER-SUV-7034', 74.00, 'Airport Terminal 1', '/images/cars/suv.svg', 1,
 'Modern compact SUV with ventilated seats, sunroof, and smart connected-car features.'),
('Audi', 'A4 Premium Plus', 2023, 'Luxury', 'Automatic', 'Petrol', 5,
 'ER-LUX-8077', 142.00, 'Tech Park Station', '/images/cars/luxury.svg', 1,
 'Refined luxury sedan delivering whisper-quiet cruising, virtual cockpit display, and quattro confidence.');
