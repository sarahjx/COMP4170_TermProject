-- Saved pairings (browser/session-backed, mirrors local storage use case)
CREATE TABLE IF NOT EXISTS saved_pairings (
    id SERIAL PRIMARY KEY,
    session_id VARCHAR(255) NOT NULL,
    primary_font VARCHAR(255) NOT NULL,
    secondary_font VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Favourites (saved fonts per session)
CREATE TABLE IF NOT EXISTS favourites (
    id SERIAL PRIMARY KEY,
    session_id VARCHAR(255) NOT NULL,
    font_family VARCHAR(255) NOT NULL,
    category VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_saved_pairings_session ON saved_pairings(session_id);
CREATE INDEX idx_favourites_session ON favourites(session_id);
