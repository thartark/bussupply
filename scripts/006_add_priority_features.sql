-- Add multi-location support
CREATE TABLE IF NOT EXISTS business_locations (
    id SERIAL PRIMARY KEY,
    business_id INTEGER REFERENCES businesses(id) ON DELETE CASCADE,
    location_name VARCHAR(255) NOT NULL,
    address TEXT,
    city VARCHAR(100),
    state VARCHAR(50),
    zip_code VARCHAR(20),
    is_primary BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Add approval workflows
CREATE TABLE IF NOT EXISTS approval_workflows (
    id SERIAL PRIMARY KEY,
    business_id INTEGER REFERENCES businesses(id) ON DELETE CASCADE,
    approval_threshold DECIMAL(10, 2) DEFAULT 500.00, -- Amount requiring approval
    approver_email VARCHAR(255),
    approver_name VARCHAR(255),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS approval_requests (
    id SERIAL PRIMARY KEY,
    commitment_id INTEGER REFERENCES commitments(id) ON DELETE CASCADE,
    workflow_id INTEGER REFERENCES approval_workflows(id),
    status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    requested_amount DECIMAL(10, 2),
    notes TEXT,
    approved_by VARCHAR(255),
    approved_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Enhanced group buy price tiers with better tracking
ALTER TABLE group_buy_price_tiers 
    ADD COLUMN IF NOT EXISTS tier_name VARCHAR(100),
    ADD COLUMN IF NOT EXISTS is_unlocked BOOLEAN DEFAULT false;

-- Add geographic radius settings for group buys
ALTER TABLE group_buys
    ADD COLUMN IF NOT EXISTS zip_code_radius INTEGER DEFAULT 50, -- miles
    ADD COLUMN IF NOT EXISTS target_zip_codes TEXT[], -- specific zips if needed
    ADD COLUMN IF NOT EXISTS target_industries INTEGER[]; -- array of industry IDs

-- Track which businesses viewed each group buy
CREATE TABLE IF NOT EXISTS group_buy_views (
    id SERIAL PRIMARY KEY,
    group_buy_id INTEGER REFERENCES group_buys(id) ON DELETE CASCADE,
    business_id INTEGER REFERENCES businesses(id) ON DELETE CASCADE,
    view_count INTEGER DEFAULT 1,
    last_viewed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(group_buy_id, business_id)
);

-- Business recommendations based on similar businesses
CREATE TABLE IF NOT EXISTS business_recommendations (
    id SERIAL PRIMARY KEY,
    business_id INTEGER REFERENCES businesses(id) ON DELETE CASCADE,
    sku_id INTEGER REFERENCES skus(id) ON DELETE CASCADE,
    recommendation_score DECIMAL(5, 2), -- 0-100 score
    based_on_industry BOOLEAN DEFAULT true,
    based_on_location BOOLEAN DEFAULT false,
    similar_business_count INTEGER, -- How many similar businesses buy this
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(business_id, sku_id)
);

-- Category templates for quick product selection
CREATE TABLE IF NOT EXISTS category_templates (
    id SERIAL PRIMARY KEY,
    industry_id INTEGER REFERENCES industries(id),
    category_id INTEGER REFERENCES categories(id),
    template_name VARCHAR(255) NOT NULL,
    description TEXT,
    included_skus INTEGER[], -- Array of SKU IDs
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Notifications system
CREATE TABLE IF NOT EXISTS notifications (
    id SERIAL PRIMARY KEY,
    business_id INTEGER REFERENCES businesses(id) ON DELETE CASCADE,
    notification_type VARCHAR(50) CHECK (notification_type IN ('price_drop', 'tier_unlocked', 'deadline_reminder', 'approval_needed', 'group_buy_success')),
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    link_url TEXT,
    is_read BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Update commitments to link to specific locations
ALTER TABLE commitments
    ADD COLUMN IF NOT EXISTS location_id INTEGER REFERENCES business_locations(id),
    ADD COLUMN IF NOT EXISTS requires_approval BOOLEAN DEFAULT false,
    ADD COLUMN IF NOT EXISTS approval_status VARCHAR(50) DEFAULT 'not_required' CHECK (approval_status IN ('not_required', 'pending', 'approved', 'rejected'));

-- Index for faster geographic queries
CREATE INDEX IF NOT EXISTS idx_group_buys_zip ON group_buys USING gin(target_zip_codes);
CREATE INDEX IF NOT EXISTS idx_notifications_business_unread ON notifications(business_id, is_read);
CREATE INDEX IF NOT EXISTS idx_recommendations_business ON business_recommendations(business_id, recommendation_score);

-- Seed some category templates for restaurants
INSERT INTO category_templates (industry_id, category_id, template_name, description, included_skus)
SELECT 
    i.id,
    c.id,
    'Restaurant Essentials Starter Pack',
    'Most commonly purchased items for new restaurants',
    ARRAY(SELECT id FROM skus WHERE category_id = c.id AND sku_code IN ('TP-2PLY-96', 'PT-SELECT-30', 'NAPKIN-WHT-6000', 'GLOVE-VIYL-M-1000') LIMIT 4)
FROM industries i, categories c
WHERE i.name = 'Restaurant & Food Service' AND c.name = 'Janitorial Supplies'
ON CONFLICT DO NOTHING;
