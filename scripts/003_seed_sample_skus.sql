-- Insert sample SKUs for demonstration
INSERT INTO skus (sku_code, product_name, description, category_id, unit_type, units_per_package, supplier_name, our_price, msrp, min_order_quantity, image_url) VALUES
-- Paper Products
('TP-2PLY-96', 'Ultra Soft 2-Ply Toilet Paper', 'Commercial grade 2-ply toilet paper, 96 rolls per case', 2, 'case', 96, 'Sysco', 42.99, 59.99, 1, '/placeholder.svg?height=200&width=200'),
('PT-SELECT-30', 'Premium Paper Towels', 'Select-a-size paper towels, 30 rolls per case', 2, 'case', 30, 'Sysco', 38.50, 52.99, 1, '/placeholder.svg?height=200&width=200'),
('NAPKIN-WHT-6000', 'White Dinner Napkins', 'Single-ply white napkins, 6000 count', 2, 'case', 6000, 'Sysco', 28.99, 39.99, 1, '/placeholder.svg?height=200&width=200'),

-- Safety & PPE
('GLOVE-NITR-L-1000', 'Nitrile Gloves - Large', 'Powder-free nitrile gloves, 1000 per case', 3, 'case', 1000, 'Medline', 89.99, 125.99, 1, '/placeholder.svg?height=200&width=200'),
('GLOVE-VIYL-M-1000', 'Vinyl Gloves - Medium', 'Powder-free vinyl gloves, 1000 per case', 3, 'case', 1000, 'Medline', 54.99, 79.99, 1, '/placeholder.svg?height=200&width=200'),
('SANITIZER-GAL-4', 'Hand Sanitizer 70% Alcohol', 'Gel hand sanitizer, 4 gallons per case', 3, 'case', 4, 'Purell', 68.99, 95.99, 1, '/placeholder.svg?height=200&width=200'),

-- Cleaning Supplies
('DISINF-SPR-12', 'Disinfectant Spray', 'Hospital-grade disinfectant spray, 12 cans per case', 1, 'case', 12, 'Clorox', 45.99, 64.99, 1, '/placeholder.svg?height=200&width=200'),
('CLEAN-WIPE-2400', 'Disinfecting Wipes', 'Antibacterial cleaning wipes, 2400 count', 1, 'case', 2400, 'Clorox', 52.99, 74.99, 1, '/placeholder.svg?height=200&width=200'),
('BLEACH-GAL-6', 'Commercial Bleach', 'Concentrated bleach solution, 6 gallons per case', 1, 'case', 6, 'Clorox', 32.99, 46.99, 1, '/placeholder.svg?height=200&width=200'),

-- Janitorial Equipment
('MOP-HEAD-12', 'Cotton Mop Heads', 'Large cotton loop mop heads, 12 per case', 4, 'case', 12, 'Rubbermaid', 58.99, 79.99, 1, '/placeholder.svg?height=200&width=200'),
('TRASH-BAG-200', 'Heavy Duty Trash Bags 55gal', 'Extra strength 55 gallon bags, 200 per case', 4, 'case', 200, 'Glad', 44.99, 62.99, 1, '/placeholder.svg?height=200&width=200')
ON CONFLICT (sku_code) DO NOTHING;
