-- Businesses table
CREATE TABLE IF NOT EXISTS businesses (
    id SERIAL PRIMARY KEY,
    business_name VARCHAR(255) NOT NULL,
    contact_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(50),
    address TEXT,
    city VARCHAR(100),
    state VARCHAR(50),
    zip_code VARCHAR(20),
    business_size VARCHAR(50) CHECK (business_size IN ('small', 'medium', 'large')),
    industry VARCHAR(100),
    status VARCHAR(50) DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'pending')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Product categories
CREATE TABLE IF NOT EXISTS categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- SKUs / Products
CREATE TABLE IF NOT EXISTS skus (
    id SERIAL PRIMARY KEY,
    sku_code VARCHAR(100) UNIQUE NOT NULL,
    product_name VARCHAR(255) NOT NULL,
    description TEXT,
    category_id INTEGER REFERENCES categories(id),
    unit_type VARCHAR(50) NOT NULL, -- 'case', 'box', 'roll', 'pack', etc.
    units_per_package INTEGER NOT NULL,
    supplier_name VARCHAR(255),
    our_price DECIMAL(10, 2) NOT NULL,
    msrp DECIMAL(10, 2),
    min_order_quantity INTEGER DEFAULT 1,
    is_active BOOLEAN DEFAULT true,
    image_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Business invoices (uploaded by customers)
CREATE TABLE IF NOT EXISTS invoices (
    id SERIAL PRIMARY KEY,
    business_id INTEGER REFERENCES businesses(id) ON DELETE CASCADE,
    invoice_number VARCHAR(100),
    supplier_name VARCHAR(255),
    invoice_date DATE,
    total_amount DECIMAL(10, 2),
    file_url TEXT,
    status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'processed', 'archived')),
    notes TEXT,
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    processed_at TIMESTAMP
);

-- Invoice line items (manually entered from invoices)
CREATE TABLE IF NOT EXISTS invoice_items (
    id SERIAL PRIMARY KEY,
    invoice_id INTEGER REFERENCES invoices(id) ON DELETE CASCADE,
    product_description VARCHAR(255) NOT NULL,
    quantity INTEGER NOT NULL,
    unit_price DECIMAL(10, 2) NOT NULL,
    total_price DECIMAL(10, 2) NOT NULL,
    matched_sku_id INTEGER REFERENCES skus(id),
    potential_savings DECIMAL(10, 2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Group buys
CREATE TABLE IF NOT EXISTS group_buys (
    id SERIAL PRIMARY KEY,
    sku_id INTEGER REFERENCES skus(id),
    title VARCHAR(255) NOT NULL,
    description TEXT,
    start_date TIMESTAMP NOT NULL,
    end_date TIMESTAMP NOT NULL,
    min_participants INTEGER DEFAULT 1,
    max_participants INTEGER,
    current_participants INTEGER DEFAULT 0,
    base_price DECIMAL(10, 2) NOT NULL,
    discounted_price DECIMAL(10, 2) NOT NULL,
    discount_percentage DECIMAL(5, 2),
    status VARCHAR(50) DEFAULT 'active' CHECK (status IN ('active', 'closed', 'completed', 'cancelled')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Group buy participants
CREATE TABLE IF NOT EXISTS group_buy_participants (
    id SERIAL PRIMARY KEY,
    group_buy_id INTEGER REFERENCES group_buys(id) ON DELETE CASCADE,
    business_id INTEGER REFERENCES businesses(id) ON DELETE CASCADE,
    quantity INTEGER NOT NULL,
    total_price DECIMAL(10, 2) NOT NULL,
    payment_status VARCHAR(50) DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'cancelled')),
    joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(group_buy_id, business_id)
);

-- Price history (track price changes over time)
CREATE TABLE IF NOT EXISTS price_history (
    id SERIAL PRIMARY KEY,
    sku_id INTEGER REFERENCES skus(id) ON DELETE CASCADE,
    price DECIMAL(10, 2) NOT NULL,
    effective_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_businesses_email ON businesses(email);
CREATE INDEX IF NOT EXISTS idx_skus_category ON skus(category_id);
CREATE INDEX IF NOT EXISTS idx_skus_active ON skus(is_active);
CREATE INDEX IF NOT EXISTS idx_invoices_business ON invoices(business_id);
CREATE INDEX IF NOT EXISTS idx_invoice_items_invoice ON invoice_items(invoice_id);
CREATE INDEX IF NOT EXISTS idx_invoice_items_sku ON invoice_items(matched_sku_id);
CREATE INDEX IF NOT EXISTS idx_group_buys_status ON group_buys(status);
CREATE INDEX IF NOT EXISTS idx_group_buy_participants_business ON group_buy_participants(business_id);
