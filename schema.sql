-- INNOVENGERS Database Schema

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    phone TEXT,
    city TEXT,
    aadhaar TEXT,
    password TEXT NOT NULL,
    points INTEGER DEFAULT 0,
    streak INTEGER DEFAULT 0,
    rank INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tasks table
CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    category TEXT NOT NULL, -- 'air', 'water', 'waste', 'general'
    points INTEGER DEFAULT 0,
    icon TEXT,
    difficulty TEXT DEFAULT 'easy', -- 'easy', 'medium', 'hard'
    is_active BOOLEAN DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- User tasks (completed tasks)
CREATE TABLE IF NOT EXISTS user_tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    task_id INTEGER NOT NULL,
    status TEXT DEFAULT 'pending', -- 'pending', 'completed', 'verified'
    evidence_file TEXT,
    submission_notes TEXT,
    points_earned INTEGER DEFAULT 0,
    completed_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id),
    FOREIGN KEY (task_id) REFERENCES tasks (id)
);

-- Reports table (pollution reports)
CREATE TABLE IF NOT EXISTS reports (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    city TEXT NOT NULL,
    category TEXT NOT NULL, -- 'air_pollution', 'water_contamination', 'waste_dumping', 'noise_pollution', 'deforestation', 'industrial_pollution', 'other'
    severity TEXT DEFAULT 'medium', -- 'low', 'medium', 'high', 'critical'
    location_details TEXT,
    evidence_files TEXT, -- Comma-separated list of uploaded files
    reporter_name TEXT,
    reporter_phone TEXT,
    reporter_email TEXT,
    anonymous BOOLEAN DEFAULT 0,
    urgent BOOLEAN DEFAULT 0,
    follow_up BOOLEAN DEFAULT 1,
    latitude REAL,
    longitude REAL,
    status TEXT DEFAULT 'pending', -- 'pending', 'investigating', 'resolved', 'rejected'
    admin_notes TEXT,
    resolved_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id)
);

-- News articles table
CREATE TABLE IF NOT EXISTS news (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    summary TEXT,
    content TEXT,
    category TEXT NOT NULL, -- 'air', 'water', 'positive', 'government', 'awareness'
    author TEXT,
    source_url TEXT,
    image_url TEXT,
    is_featured BOOLEAN DEFAULT 0,
    published_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Achievements table
CREATE TABLE IF NOT EXISTS achievements (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    icon TEXT,
    points_required INTEGER DEFAULT 0,
    category TEXT, -- 'air', 'water', 'community', 'streak'
    badge_color TEXT DEFAULT '#gold',
    is_active BOOLEAN DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- User achievements
CREATE TABLE IF NOT EXISTS user_achievements (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    achievement_id INTEGER NOT NULL,
    earned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id),
    FOREIGN KEY (achievement_id) REFERENCES achievements (id),
    UNIQUE(user_id, achievement_id)
);

-- Rewards table
CREATE TABLE IF NOT EXISTS rewards (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    points_cost INTEGER NOT NULL,
    category TEXT, -- 'certificate', 'gift', 'voucher', 'experience'
    rank_requirement INTEGER, -- minimum rank required
    is_available BOOLEAN DEFAULT 1,
    stock_quantity INTEGER DEFAULT -1, -- -1 for unlimited
    image_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- User rewards (claimed rewards)
CREATE TABLE IF NOT EXISTS user_rewards (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    reward_id INTEGER NOT NULL,
    status TEXT DEFAULT 'pending', -- 'pending', 'approved', 'delivered'
    claimed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id),
    FOREIGN KEY (reward_id) REFERENCES rewards (id)
);

-- Badges table for unified reward system
CREATE TABLE IF NOT EXISTS badges (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    icon TEXT,
    points_required INTEGER NOT NULL,
    badge_type TEXT NOT NULL, -- 'bronze', 'silver', 'gold'
    color TEXT DEFAULT '#FFD700',
    is_active BOOLEAN DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- User badges
CREATE TABLE IF NOT EXISTS user_badges (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    badge_id INTEGER NOT NULL,
    earned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id),
    FOREIGN KEY (badge_id) REFERENCES badges (id),
    UNIQUE(user_id, badge_id)
);

-- Vouchers table
CREATE TABLE IF NOT EXISTS vouchers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    sponsor TEXT NOT NULL,
    value TEXT, -- e.g., "₹500", "20% off", "Free delivery"
    voucher_code TEXT,
    points_required INTEGER NOT NULL,
    category TEXT, -- 'shopping', 'food', 'transport', 'eco_products'
    expiry_days INTEGER DEFAULT 365,
    is_active BOOLEAN DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- User vouchers
CREATE TABLE IF NOT EXISTS user_vouchers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    voucher_id INTEGER NOT NULL,
    voucher_code TEXT NOT NULL,
    status TEXT DEFAULT 'active', -- 'active', 'used', 'expired'
    expires_at TIMESTAMP,
    used_at TIMESTAMP,
    earned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id),
    FOREIGN KEY (voucher_id) REFERENCES vouchers (id)
);

-- Eco rewards table for special milestone rewards
CREATE TABLE IF NOT EXISTS eco_rewards (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    points_required INTEGER NOT NULL,
    reward_type TEXT NOT NULL, -- 'eco_product', 'experience', 'certificate'
    value TEXT,
    is_milestone BOOLEAN DEFAULT 0,
    stock_quantity INTEGER DEFAULT -1,
    is_active BOOLEAN DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- User eco rewards
CREATE TABLE IF NOT EXISTS user_eco_rewards (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    eco_reward_id INTEGER NOT NULL,
    status TEXT DEFAULT 'pending', -- 'pending', 'approved', 'delivered'
    claimed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id),
    FOREIGN KEY (eco_reward_id) REFERENCES eco_rewards (id)
);

-- Environmental data (AQI/WQI historical data)
CREATE TABLE IF NOT EXISTS environmental_data (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    location TEXT NOT NULL,
    data_type TEXT NOT NULL, -- 'aqi', 'wqi'
    value REAL NOT NULL,
    status TEXT, -- 'good', 'moderate', 'unhealthy', etc.
    recorded_at TIMESTAMP NOT NULL,
    source TEXT, -- data source
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Contact information
CREATE TABLE IF NOT EXISTS contacts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    type TEXT NOT NULL, -- 'pollution_board', 'ngo', 'helpline', 'government'
    phone TEXT,
    email TEXT,
    website TEXT,
    address TEXT,
    city TEXT,
    state TEXT,
    is_active BOOLEAN DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample data

-- Sample tasks
INSERT OR IGNORE INTO tasks (title, description, category, points, icon, difficulty) VALUES
('Report Air Pollution', 'Submit a report about air pollution in your area with photo evidence', 'air', 50, '🌬️', 'easy'),
('Organize Clean Water Drive', 'Organize or participate in a water body cleaning activity', 'water', 100, '💧', 'medium'),
('Plant Trees', 'Plant trees in your community and submit photo proof', 'air', 75, '🌳', 'medium'),
('Waste Segregation Campaign', 'Educate others about proper waste segregation', 'waste', 25, '♻️', 'easy'),
('Air Quality Monitoring', 'Monitor and report air quality in your area for a week', 'air', 150, '📊', 'hard'),
('Water Conservation Workshop', 'Conduct a workshop on water conservation techniques', 'water', 120, '💡', 'hard');

-- Sample achievements
INSERT OR IGNORE INTO achievements (name, description, icon, points_required, category) VALUES
('Eco Warrior', 'Complete your first environmental task', '🏆', 50, 'general'),
('Clean Air Champion', 'Complete 5 air pollution related tasks', '🌬️', 250, 'air'),
('Water Guardian', 'Complete 5 water conservation tasks', '💧', 250, 'water'),
('Community Leader', 'Organize 3 community environmental events', '👥', 500, 'community'),
('Streak Master', 'Maintain a 30-day activity streak', '🔥', 1000, 'streak'),
('Report Hero', 'Submit 10 verified pollution reports', '📋', 500, 'general');

-- Sample rewards
INSERT OR IGNORE INTO rewards (name, description, points_cost, category, rank_requirement) VALUES
('Eco Certificate', 'Digital certificate recognizing your environmental contribution', 100, 'certificate', 0),
('Plant Sapling Kit', 'Kit containing seeds and tools for planting', 200, 'gift', 0),
('Eco-Friendly Water Bottle', 'Reusable water bottle made from recycled materials', 300, 'gift', 0),
('Solar Power Bank', 'Portable solar-powered charging device', 500, 'gift', 50),
('Premium Eco Gift Hamper', 'Exclusive hamper with eco-friendly products', 1000, 'gift', 10),
('Environmental Workshop Pass', 'Free entry to premium environmental workshops', 750, 'experience', 25);

-- Sample badges for unified reward system
INSERT OR IGNORE INTO badges (name, description, icon, points_required, badge_type, color) VALUES
('Bronze Environmental Champion', 'Awarded for reaching 1000 points in environmental activities', '🥉', 1000, 'bronze', '#CD7F32'),
('Silver Environmental Guardian', 'Awarded for reaching 2000 points in environmental activities', '🥈', 2000, 'silver', '#C0C0C0'),
('Gold Environmental Hero', 'Awarded for reaching 3000 points in environmental activities', '🥇', 3000, 'gold', '#FFD700');

-- Sample vouchers
INSERT OR IGNORE INTO vouchers (name, description, sponsor, value, points_required, category) VALUES
('Eco Store Discount', '20% off on eco-friendly products', 'GreenMart', '20% OFF', 5000, 'eco_products'),
('Organic Food Voucher', '₹500 off on organic groceries', 'OrganicBazaar', '₹500', 5000, 'food'),
('Green Transport Credit', 'Free metro/bus rides worth ₹300', 'City Transport', '₹300', 5000, 'transport'),
('Sustainable Fashion Discount', '25% off on sustainable clothing', 'EcoWear', '25% OFF', 5000, 'shopping'),
('Plant Nursery Voucher', '₹1000 credit for plants and gardening supplies', 'Green Nursery', '₹1000', 5000, 'eco_products'),
('Renewable Energy Discount', '15% off on solar panels and accessories', 'SolarTech', '15% OFF', 5000, 'eco_products');

-- Sample eco rewards for milestone achievements
INSERT OR IGNORE INTO eco_rewards (name, description, points_required, reward_type, value, is_milestone) VALUES
('Premium Air Purifier', 'High-efficiency HEPA air purifier for home use', 10000, 'eco_product', '₹15,000 value', 1),
('Solar Water Heater', 'Complete solar water heating system installation', 10000, 'eco_product', '₹25,000 value', 1),
('Electric Bicycle', 'Eco-friendly electric bicycle for sustainable transport', 10000, 'eco_product', '₹30,000 value', 1),
('Rainwater Harvesting System', 'Complete rainwater harvesting setup for homes', 10000, 'eco_product', '₹20,000 value', 1),
('Organic Farming Kit', 'Complete kit for starting organic farming at home', 50000, 'eco_product', '₹50,000 value', 1),
('Solar Panel Installation', 'Complete solar panel system for home energy', 50000, 'eco_product', '₹1,00,000 value', 1),
('Electric Vehicle Subsidy', 'Subsidy voucher for purchasing electric vehicles', 50000, 'eco_product', '₹75,000 subsidy', 1),
('Green Building Consultation', 'Professional consultation for eco-friendly home design', 50000, 'experience', '₹25,000 value', 1);

-- Sample news articles
INSERT OR IGNORE INTO news (title, summary, content, category, author, published_at) VALUES
('Delhi Air Quality Shows Improvement', 'Recent measures have led to a 15% improvement in Delhi air quality index', 'Detailed content about air quality improvements...', 'air', 'Environmental Reporter', '2024-01-28 10:00:00'),
('Ganga River Cleaning Project Update', 'Government reports significant progress in Ganga cleaning initiative', 'Comprehensive update on river cleaning efforts...', 'water', 'Water Conservation Team', '2024-01-27 14:30:00'),
('Community Plants 10,000 Trees', 'Local volunteers successfully complete massive tree plantation drive', 'Inspiring story of community environmental action...', 'positive', 'Community Correspondent', '2024-01-26 09:15:00'),
('New Water Treatment Plant Inaugurated', 'State-of-the-art facility to treat 50 million liters daily', 'Details about the new water treatment technology...', 'government', 'Infrastructure Reporter', '2024-01-25 16:45:00');

-- Sample contacts
INSERT OR IGNORE INTO contacts (name, type, phone, email, website, city, state) VALUES
('Central Pollution Control Board', 'pollution_board', '011-43102030', 'cpcb@nic.in', 'cpcb.nic.in', 'New Delhi', 'Delhi'),
('Delhi Pollution Control Committee', 'pollution_board', '011-22305792', 'dpcc@nic.in', 'dpcc.delhigovt.nic.in', 'New Delhi', 'Delhi'),
('Centre for Science and Environment', 'ngo', '011-40616000', 'cse@cseindia.org', 'cseindia.org', 'New Delhi', 'Delhi'),
('Greenpeace India', 'ngo', '080-41154861', 'supporter.in@greenpeace.org', 'greenpeace.org/india', 'Bangalore', 'Karnataka'),
('National Green Tribunal', 'government', '011-24362681', 'regngt@nic.in', 'greentribunal.gov.in', 'New Delhi', 'Delhi'),
('Environmental Helpline', 'helpline', '1800-11-0031', 'help@environment.gov.in', 'moef.gov.in', 'New Delhi', 'Delhi');

-- Sample environmental data
INSERT OR IGNORE INTO environmental_data (location, data_type, value, status, recorded_at, source) VALUES
('Delhi', 'aqi', 554, 'Hazardous', '2024-01-28 12:00:00', 'CPCB'),
('Gurgaon', 'aqi', 487, 'Hazardous', '2024-01-28 12:00:00', 'CPCB'),
('Noida', 'aqi', 521, 'Hazardous', '2024-01-28 12:00:00', 'CPCB'),
('Mumbai', 'aqi', 298, 'Very Unhealthy', '2024-01-28 12:00:00', 'CPCB'),
('Kolkata', 'aqi', 356, 'Hazardous', '2024-01-28 12:00:00', 'CPCB'),
('Chennai', 'aqi', 189, 'Unhealthy', '2024-01-28 12:00:00', 'CPCB'),
('Bangalore', 'aqi', 167, 'Unhealthy', '2024-01-28 12:00:00', 'CPCB'),
('Hyderabad', 'aqi', 203, 'Very Unhealthy', '2024-01-28 12:00:00', 'CPCB'),
('Ganges River', 'wqi', 89, 'Excellent', '2024-01-28 12:00:00', 'CPCB'),
('Yamuna River', 'wqi', 78, 'Good', '2024-01-28 12:00:00', 'CPCB'),
('Narmada River', 'wqi', 92, 'Excellent', '2024-01-28 12:00:00', 'CPCB'),
('Godavari River', 'wqi', 85, 'Good', '2024-01-28 12:00:00', 'CPCB'),
('Krishna River', 'wqi', 87, 'Good', '2024-01-28 12:00:00', 'CPCB'),
('Cauvery River', 'wqi', 91, 'Excellent', '2024-01-28 12:00:00', 'CPCB'),
('Chilika Lake', 'wqi', 94, 'Excellent', '2024-01-28 12:00:00', 'CPCB'),
('Dal Lake', 'wqi', 82, 'Good', '2024-01-28 12:00:00', 'CPCB');