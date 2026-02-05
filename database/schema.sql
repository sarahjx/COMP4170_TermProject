-- Fonts table (cached Google Fonts data)
CREATE TABLE IF NOT EXISTS fonts (
    id SERIAL PRIMARY KEY,
    family VARCHAR(255) UNIQUE NOT NULL,
    category VARCHAR(50),
    variants TEXT[],
    subsets TEXT[],
    popularity INTEGER,
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Popular pairings table
CREATE TABLE IF NOT EXISTS font_pairings (
    id SERIAL PRIMARY KEY,
    primary_font VARCHAR(255) NOT NULL,
    secondary_font VARCHAR(255) NOT NULL,
    category VARCHAR(100),
    use_case VARCHAR(255),
    popularity_score INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Analytics table
CREATE TABLE IF NOT EXISTS usage_analytics (
    id SERIAL PRIMARY KEY,
    font_family VARCHAR(255),
    action_type VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for performance
CREATE INDEX idx_fonts_family ON fonts(family);
CREATE INDEX idx_fonts_category ON fonts(category);
CREATE INDEX idx_pairings_primary ON font_pairings(primary_font);
CREATE INDEX idx_pairings_category ON font_pairings(category);
