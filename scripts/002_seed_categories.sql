-- Insert common supply categories
INSERT INTO categories (name, description) VALUES
('Cleaning Supplies', 'General cleaning products including sprays, wipes, and solutions'),
('Paper Products', 'Toilet paper, paper towels, napkins, and tissues'),
('Safety & PPE', 'Personal protective equipment including gloves, masks, and sanitizers'),
('Janitorial Equipment', 'Mops, brooms, buckets, and other cleaning tools'),
('Food Service', 'Disposable plates, cups, utensils, and food storage'),
('Office Supplies', 'Pens, paper, folders, and general office items'),
('Breakroom Supplies', 'Coffee, snacks, and breakroom essentials')
ON CONFLICT (name) DO NOTHING;
