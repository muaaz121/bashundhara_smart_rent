-- Seed sample listings for Bashundhara Living platform
-- This script creates sample listings with various property types across different blocks

-- Note: You'll need to replace 'YOUR_LANDLORD_USER_ID_HERE' with an actual user ID from your profiles table
-- Or you can create a demo landlord account first

-- Insert sample listings
INSERT INTO listings (
  landlord_id,
  title,
  description,
  property_type,
  block,
  road,
  floor_number,
  total_bedrooms,
  total_bathrooms,
  size_sqft,
  price_per_month,
  amenities,
  images,
  is_available
) VALUES
-- Sample 1: Luxury Apartment in Block E
(
  (SELECT id FROM profiles WHERE role = 'landlord' LIMIT 1),
  'Luxury 3BHK Apartment with Modern Amenities',
  'Beautiful spacious 3-bedroom apartment in prime Block E location. Features modern kitchen, large living room, and stunning city views. Perfect for families looking for comfort and convenience.',
  'apartment',
  'E',
  'Road 5',
  7,
  3,
  2,
  1350,
  42000,
  ARRAY['Gym', 'Pool', 'Parking', 'Security', 'Generator', 'Elevator', 'Balcony', 'WiFi'],
  ARRAY[
    '/placeholder.svg?height=400&width=600',
    '/placeholder.svg?height=400&width=600',
    '/placeholder.svg?height=400&width=600',
    '/placeholder.svg?height=400&width=600'
  ],
  true
),

-- Sample 2: Affordable Studio in Block C
(
  (SELECT id FROM profiles WHERE role = 'landlord' LIMIT 1),
  'Cozy Studio Apartment - Perfect for Students',
  'Affordable studio apartment ideal for students or young professionals. Located near universities and shopping centers. Includes all basic amenities and 24/7 security.',
  'studio',
  'C',
  'Road 12',
  4,
  1,
  1,
  450,
  18000,
  ARRAY['Security', 'Generator', 'Elevator', 'WiFi'],
  ARRAY[
    '/placeholder.svg?height=400&width=600',
    '/placeholder.svg?height=400&width=600',
    '/placeholder.svg?height=400&width=600'
  ],
  true
),

-- Sample 3: Family Apartment in Block J
(
  (SELECT id FROM profiles WHERE role = 'landlord' LIMIT 1),
  'Spacious 4BHK Family Apartment',
  'Perfect for large families! This 4-bedroom apartment offers plenty of space with attached bathrooms, large balconies, and a separate servant room. Located in peaceful Block J.',
  'apartment',
  'J',
  'Road 8',
  5,
  4,
  3,
  1800,
  55000,
  ARRAY['Gym', 'Parking', 'Security', 'Generator', 'Elevator', 'Balcony'],
  ARRAY[
    '/placeholder.svg?height=400&width=600',
    '/placeholder.svg?height=400&width=600',
    '/placeholder.svg?height=400&width=600',
    '/placeholder.svg?height=400&width=600'
  ],
  true
),

-- Sample 4: Single Room in Block A
(
  (SELECT id FROM profiles WHERE role = 'landlord' LIMIT 1),
  'Single Room with Attached Bathroom - Block A',
  'Clean and comfortable single room perfect for working professionals. Comes with attached bathroom, WiFi, and access to shared kitchen. Great location near main road.',
  'single_room',
  'A',
  'Road 3',
  3,
  1,
  1,
  300,
  12000,
  ARRAY['Security', 'Generator', 'WiFi'],
  ARRAY[
    '/placeholder.svg?height=400&width=600',
    '/placeholder.svg?height=400&width=600'
  ],
  true
),

-- Sample 5: Shared Room in Block H
(
  (SELECT id FROM profiles WHERE role = 'landlord' LIMIT 1),
  'Shared Room for Students - 2 Beds',
  'Budget-friendly shared accommodation for students. Clean, safe environment with 24/7 security. Includes WiFi, electricity, and water. Close to major universities.',
  'shared_room',
  'H',
  'Road 15',
  2,
  1,
  1,
  280,
  8000,
  ARRAY['Security', 'Generator', 'WiFi'],
  ARRAY[
    '/placeholder.svg?height=400&width=600',
    '/placeholder.svg?height=400&width=600'
  ],
  true
),

-- Sample 6: Modern Apartment in Block D
(
  (SELECT id FROM profiles WHERE role = 'landlord' LIMIT 1),
  'Modern 2BHK with Pool & Gym Access',
  'Contemporary 2-bedroom apartment with access to building pool and gym. Features modern fixtures, ample natural light, and convenient location near shopping areas.',
  'apartment',
  'D',
  'Road 7',
  6,
  2,
  2,
  900,
  32000,
  ARRAY['Gym', 'Pool', 'Parking', 'Security', 'Generator', 'Elevator', 'WiFi'],
  ARRAY[
    '/placeholder.svg?height=400&width=600',
    '/placeholder.svg?height=400&width=600',
    '/placeholder.svg?height=400&width=600'
  ],
  true
),

-- Sample 7: Penthouse in Block K
(
  (SELECT id FROM profiles WHERE role = 'landlord' LIMIT 1),
  'Premium Penthouse - 3BHK with Rooftop',
  'Exclusive penthouse apartment with private rooftop terrace. Stunning views, luxurious finishes, and all premium amenities. Perfect for those seeking the best.',
  'apartment',
  'K',
  'Road 10',
  12,
  3,
  3,
  2000,
  75000,
  ARRAY['Gym', 'Pool', 'Parking', 'Security', 'Generator', 'Elevator', 'Balcony', 'WiFi'],
  ARRAY[
    '/placeholder.svg?height=400&width=600',
    '/placeholder.svg?height=400&width=600',
    '/placeholder.svg?height=400&width=600',
    '/placeholder.svg?height=400&width=600'
  ],
  true
),

-- Sample 8: Budget Apartment in Block B
(
  (SELECT id FROM profiles WHERE role = 'landlord' LIMIT 1),
  'Affordable 2BHK - Great Value',
  'Well-maintained 2-bedroom apartment at an affordable price. Basic amenities included with good security. Perfect for small families on a budget.',
  'apartment',
  'B',
  'Road 4',
  3,
  2,
  1,
  750,
  22000,
  ARRAY['Security', 'Generator', 'Elevator', 'Parking'],
  ARRAY[
    '/placeholder.svg?height=400&width=600',
    '/placeholder.svg?height=400&width=600'
  ],
  true
);

-- Note: The script will only work if there's at least one landlord profile in the database
-- If the insert fails, create a landlord account first through the sign-up page
