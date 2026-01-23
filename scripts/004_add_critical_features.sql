-- Add SKU standardization and matching tables
CREATE TABLE IF NOT EXISTS sku_standardization (
    id SERIAL PRIMARY KEY,
    standardized_name VARCHAR(255) UNIQUE NOT NULL,
    category_id INTEGER REFERENCES categories(id),
    common_keywords TEXT[], -- Array of keywords for matching
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS sku_matches (
    id SERIAL PRIMARY KEY,
    sku_id INTEGER REFERENCES skus(id) ON DELETE CASCADE,
    standardized_sku_id INTEGER REFERENCES sku_standardization(id) ON DELETE CASCADE,
    match_confidence DECIMAL(5, 2) DEFAULT 100.00, -- Percentage confidence in the match
    status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    matched_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(sku_id, standardized_sku_id)
);

-- Add industry types reference
CREATE TABLE IF NOT EXISTS industries (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL,
    common_supplies TEXT[], -- Array of commonly purchased SKU codes
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Update businesses table to link to industries
ALTER TABLE businesses 
    DROP COLUMN IF EXISTS industry,
    ADD COLUMN industry_id INTEGER REFERENCES industries(id);

-- Add employee count for better business profiling
ALTER TABLE businesses 
    ADD COLUMN IF NOT EXISTS employee_count INTEGER,
    ADD COLUMN IF NOT EXISTS current_suppliers TEXT[]; -- Array of current supplier names

-- Add commitments table (non-binding pledges)
CREATE TABLE IF NOT EXISTS commitments (
    id SERIAL PRIMARY KEY,
    group_buy_id INTEGER REFERENCES group_buys(id) ON DELETE CASCADE,
    business_id INTEGER REFERENCES businesses(id) ON DELETE CASCADE,
    quantity INTEGER NOT NULL,
    estimated_price DECIMAL(10, 2) NOT NULL,
    status VARCHAR(50) DEFAULT 'pledged' CHECK (status IN ('pledged', 'confirmed', 'cancelled', 'completed')),
    is_binding BOOLEAN DEFAULT false, -- Always false initially
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(group_buy_id, business_id)
);

-- Add price tiers for group buys
CREATE TABLE IF NOT EXISTS group_buy_price_tiers (
    id SERIAL PRIMARY KEY,
    group_buy_id INTEGER REFERENCES group_buys(id) ON DELETE CASCADE,
    min_quantity INTEGER NOT NULL,
    price_per_unit DECIMAL(10, 2) NOT NULL,
    discount_percentage DECIMAL(5, 2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Add purchase imports table (alternative to invoice upload)
CREATE TABLE IF NOT EXISTS purchase_imports (
    id SERIAL PRIMARY KEY,
    business_id INTEGER REFERENCES businesses(id) ON DELETE CASCADE,
    import_type VARCHAR(50) CHECK (import_type IN ('invoice_upload', 'category_browse', 'manual_entry')),
    import_data JSONB, -- Flexible storage for import details
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Add geographic grouping for local deals
CREATE INDEX IF NOT EXISTS idx_businesses_zip ON businesses(zip_code);
CREATE INDEX IF NOT EXISTS idx_businesses_industry ON businesses(industry_id);

-- Seed industries
INSERT INTO industries (name, description, common_supplies) VALUES
('Restaurant & Food Service', 'Restaurants, cafes, catering businesses', ARRAY['TP-2PLY-96', 'PT-SELECT-30', 'NAPKIN-WHT-6000', 'GLOVE-VIYL-M-1000', 'SANITIZER-GAL-4']),
('Auto Repair & Service', 'Auto shops, mechanics, car washes', ARRAY['GLOVE-NITR-L-1000', 'PT-SELECT-30', 'CLEAN-WIPE-2400', 'TRASH-BAG-200']),
('Healthcare & Medical', 'Clinics, dental offices, medical facilities', ARRAY['GLOVE-NITR-L-1000', 'SANITIZER-GAL-4', 'DISINF-SPR-12', 'CLEAN-WIPE-2400']),
('Retail & General', 'Retail stores, general businesses', ARRAY['TP-2PLY-96', 'PT-SELECT-30', 'TRASH-BAG-200', 'CLEAN-WIPE-2400']),
('Cleaning Services', 'Janitorial, cleaning companies', ARRAY['DISINF-SPR-12', 'CLEAN-WIPE-2400', 'BLEACH-GAL-6', 'MOP-HEAD-12', 'TRASH-BAG-200']),
('Manufacturing', 'Factories, production facilities', ARRAY['GLOVE-NITR-L-1000', 'PT-SELECT-30', 'SANITIZER-GAL-4', 'TRASH-BAG-200']),
('Office & Professional', 'Offices, professional services', ARRAY['TP-2PLY-96', 'PT-SELECT-30', 'SANITIZER-GAL-4', 'TRASH-BAG-200'])
ON CONFLICT (name) DO NOTHING;

-- Seed standardized SKUs for matching
INSERT INTO sku_standardization (standardized_name, common_keywords) VALUES
('Nitrile Gloves', ARRAY['nitrile', 'gloves', 'exam', 'powder-free', 'latex-free']),
('Vinyl Gloves', ARRAY['vinyl', 'gloves', 'powder-free', 'disposable']),
('Toilet Paper', ARRAY['toilet', 'paper', 'tissue', 'bathroom', 'ply']),
('Paper Towels', ARRAY['paper', 'towel', 'towels', 'roll', 'select']),
('Hand Sanitizer', ARRAY['sanitizer', 'hand', 'alcohol', 'gel', 'antibacterial']),
('Disinfectant Spray', ARRAY['disinfectant', 'spray', 'cleaner', 'antibacterial']),
('Cleaning Wipes', ARRAY['wipes', 'cleaning', 'disinfecting', 'antibacterial']),
('Bleach', ARRAY['bleach', 'chlorine', 'disinfectant']),
('Trash Bags', ARRAY['trash', 'garbage', 'bags', 'waste', 'gallon']),
('Mop Heads', ARRAY['mop', 'head', 'cotton', 'cleaning'])
ON CONFLICT (standardized_name) DO NOTHING;
