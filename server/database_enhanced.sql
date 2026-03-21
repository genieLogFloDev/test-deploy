-- Madagascar Travel Agency Enhanced Database Schema
-- MySQL Database with Complete Functionality Analysis

-- Create database
CREATE DATABASE IF NOT EXISTS project_madagascar_travel_agency;
USE project_madagascar_travel_agency;

-- Users table - Enhanced with additional fields
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    first_name VARCHAR(255) NOT NULL,
    last_name VARCHAR(255) NOT NULL,
    full_name VARCHAR(511) GENERATED ALWAYS AS (CONCAT(first_name, ' ', last_name)) STORED,
    phone VARCHAR(20),
    role ENUM('admin', 'client') DEFAULT 'client',
    avatar VARCHAR(500),
    date_of_birth DATE,
    nationality VARCHAR(100),
    passport_number VARCHAR(50),
    emergency_contact_name VARCHAR(255),
    emergency_contact_phone VARCHAR(20),
    preferences JSON, -- Dietary restrictions, accessibility needs, etc.
    loyalty_points INT DEFAULT 0,
    is_verified BOOLEAN DEFAULT FALSE,
    last_login TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Circuits table - Enhanced with detailed information
CREATE TABLE circuits (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL, -- URL-friendly name
    description TEXT,
    short_description VARCHAR(500),
    price DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    original_price DECIMAL(10,2), -- For discount display
    duration_days INT NOT NULL DEFAULT 1,
    duration_nights INT DEFAULT 0,
    max_participants INT,
    min_participants INT DEFAULT 1,
    featured_image VARCHAR(500),
    gallery JSON, -- Array of image URLs
    difficulty ENUM('easy', 'medium', 'hard') DEFAULT 'easy',
    category VARCHAR(100), -- Adventure, Cultural, Relaxation, etc.
    tags JSON, -- Array of tags for search
    status ENUM('active', 'inactive', 'draft') DEFAULT 'active',
    is_featured BOOLEAN DEFAULT FALSE,
    rating DECIMAL(3,2) DEFAULT 0.00,
    review_count INT DEFAULT 0,
    booking_count INT DEFAULT 0,
    departure_locations JSON, -- Array of departure points
    included_items JSON, -- What's included in the tour
    excluded_items JSON, -- What's not included
    itinerary JSON, -- Day-by-day itinerary
    meeting_point VARCHAR(255),
    what_to_bring TEXT, -- Recommended items to bring
    cancellation_policy TEXT,
    best_season VARCHAR(100), -- Best time to visit
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Bookings table - Enhanced with payment and tracking
CREATE TABLE bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    booking_reference VARCHAR(50) UNIQUE NOT NULL, -- Human-readable reference
    user_id INT NOT NULL,
    circuit_id INT NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    num_participants INT NOT NULL CHECK (num_participants > 0),
    total_price DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    discount_amount DECIMAL(10,2) DEFAULT 0.00,
    final_price DECIMAL(10,2) GENERATED ALWAYS AS (total_price - discount_amount) STORED,
    status ENUM('pending', 'confirmed', 'paid', 'cancelled', 'refunded') DEFAULT 'pending',
    payment_status ENUM('pending', 'paid', 'refunded', 'failed') DEFAULT 'pending',
    payment_method ENUM('credit_card', 'bank_transfer', 'cash', 'mobile_money') DEFAULT 'credit_card',
    payment_id VARCHAR(255), -- Payment gateway transaction ID
    notes TEXT,
    special_requests TEXT,
    pickup_location VARCHAR(255),
    pickup_time TIME,
    guide_assigned BOOLEAN DEFAULT FALSE,
    guide_id INT NULL, -- Reference to guides table if needed
    cancellation_reason TEXT,
    cancellation_date TIMESTAMP NULL,
    refund_amount DECIMAL(10,2) DEFAULT 0.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (circuit_id) REFERENCES circuits(id) ON DELETE RESTRICT
);

-- Booking participants table - Enhanced with detailed info
CREATE TABLE booking_participants (
    id INT AUTO_INCREMENT PRIMARY KEY,
    booking_id INT NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    date_of_birth DATE,
    nationality VARCHAR(100),
    passport_number VARCHAR(50),
    passport_expiry DATE,
    dietary_restrictions TEXT,
    medical_conditions TEXT,
    emergency_contact_name VARCHAR(255),
    emergency_contact_phone VARCHAR(20),
    relationship_to_booker VARCHAR(100), -- Self, spouse, child, friend, etc.
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE
);

-- Reviews table - NEW
CREATE TABLE reviews (
    id INT AUTO_INCREMENT PRIMARY KEY,
    booking_id INT NOT NULL,
    user_id INT NOT NULL,
    circuit_id INT NOT NULL,
    rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    title VARCHAR(255),
    review TEXT,
    pros TEXT,
    cons TEXT,
    would_recommend BOOLEAN DEFAULT TRUE,
    response TEXT, -- Admin response to review
    response_date TIMESTAMP NULL,
    status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
    helpful_count INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (circuit_id) REFERENCES circuits(id) ON DELETE CASCADE
);

-- Wishlist table - NEW
CREATE TABLE wishlist (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    circuit_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (circuit_id) REFERENCES circuits(id) ON DELETE CASCADE,
    UNIQUE KEY unique_wishlist (user_id, circuit_id)
);

-- Payments table - NEW
CREATE TABLE payments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    booking_id INT NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    payment_method ENUM('credit_card', 'bank_transfer', 'cash', 'mobile_money') NOT NULL,
    payment_status ENUM('pending', 'completed', 'failed', 'refunded') DEFAULT 'pending',
    transaction_id VARCHAR(255),
    gateway_response JSON, -- Full response from payment gateway
    payment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    refund_date TIMESTAMP NULL,
    refund_reason TEXT,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE
);

-- Notifications table - NEW
CREATE TABLE notifications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    type ENUM('booking_confirmed', 'booking_cancelled', 'payment_received', 'review_request', 'promotional', 'system') NOT NULL,
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    data JSON, -- Additional data related to notification
    is_read BOOLEAN DEFAULT FALSE,
    email_sent BOOLEAN DEFAULT FALSE,
    sms_sent BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    read_at TIMESTAMP NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Contact messages table - Enhanced
CREATE TABLE contact_messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    subject VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    category ENUM('general', 'booking', 'complaint', 'partnership', 'technical') DEFAULT 'general',
    priority ENUM('low', 'medium', 'high', 'urgent') DEFAULT 'medium',
    status ENUM('new', 'read', 'in_progress', 'replied', 'closed') DEFAULT 'new',
    assigned_to INT NULL, -- Admin user assigned to handle
    response TEXT,
    response_date TIMESTAMP NULL,
    internal_notes TEXT, -- Notes visible only to admins
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Guides table - NEW
CREATE TABLE guides (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(20),
    languages JSON, -- Array of languages spoken
    specialties JSON, -- Array of specialties (wildlife, culture, adventure, etc.)
    bio TEXT,
    photo VARCHAR(500),
    rating DECIMAL(3,2) DEFAULT 0.00,
    tour_count INT DEFAULT 0,
    experience_years INT DEFAULT 0,
    certifications JSON,
    availability JSON, -- Availability schedule
    status ENUM('active', 'inactive') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- FAQ table - NEW
CREATE TABLE faq (
    id INT AUTO_INCREMENT PRIMARY KEY,
    question VARCHAR(500) NOT NULL,
    answer TEXT NOT NULL,
    category VARCHAR(100),
    order_index INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Newsletter subscribers table - NEW
CREATE TABLE newsletter_subscribers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    first_name VARCHAR(255),
    last_name VARCHAR(255),
    preferences JSON, -- Types of content they're interested in
    is_active BOOLEAN DEFAULT TRUE,
    unsubscribe_token VARCHAR(255) UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- System settings table - NEW
CREATE TABLE system_settings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    key_name VARCHAR(100) UNIQUE NOT NULL,
    value TEXT,
    description TEXT,
    type ENUM('string', 'number', 'boolean', 'json') DEFAULT 'string',
    is_public BOOLEAN DEFAULT FALSE, -- Whether this setting should be exposed to frontend
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Activity log table - NEW (for audit trail)
CREATE TABLE activity_log (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NULL,
    action VARCHAR(100) NOT NULL,
    entity_type VARCHAR(50) NOT NULL, -- user, booking, circuit, etc.
    entity_id INT NOT NULL,
    old_values JSON,
    new_values JSON,
    ip_address VARCHAR(45),
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Enhanced indexes
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_status ON users(is_verified);

CREATE INDEX idx_circuits_slug ON circuits(slug);
CREATE INDEX idx_circuits_status ON circuits(status);
CREATE INDEX idx_circuits_category ON circuits(category);
CREATE INDEX idx_circuits_featured ON circuits(is_featured);
CREATE INDEX idx_circuits_rating ON circuits(rating);
CREATE INDEX idx_circuits_price ON circuits(price);

CREATE INDEX idx_bookings_user_id ON bookings(user_id);
CREATE INDEX idx_bookings_circuit_id ON bookings(circuit_id);
CREATE INDEX idx_bookings_status ON bookings(status);
CREATE INDEX idx_bookings_payment_status ON bookings(payment_status);
CREATE INDEX idx_bookings_start_date ON bookings(start_date);
CREATE INDEX idx_bookings_reference ON bookings(booking_reference);

CREATE INDEX idx_booking_participants_booking_id ON booking_participants(booking_id);
CREATE INDEX idx_booking_participants_email ON booking_participants(email);

CREATE INDEX idx_reviews_circuit_id ON reviews(circuit_id);
CREATE INDEX idx_reviews_user_id ON reviews(user_id);
CREATE INDEX idx_reviews_status ON reviews(status);
CREATE INDEX idx_reviews_rating ON reviews(rating);

CREATE INDEX idx_wishlist_user_id ON wishlist(user_id);
CREATE INDEX idx_wishlist_circuit_id ON wishlist(circuit_id);

CREATE INDEX idx_payments_booking_id ON payments(booking_id);
CREATE INDEX idx_payments_status ON payments(payment_status);

CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_read ON notifications(is_read);

CREATE INDEX idx_contact_messages_status ON contact_messages(status);
CREATE INDEX idx_contact_messages_category ON contact_messages(category);
CREATE INDEX idx_contact_messages_priority ON contact_messages(priority);

CREATE INDEX idx_guides_status ON guides(status);
CREATE INDEX idx_guides_rating ON guides(rating);

CREATE INDEX idx_faq_category ON faq(category);
CREATE INDEX idx_faq_active ON faq(is_active);

CREATE INDEX idx_activity_log_user_id ON activity_log(user_id);
CREATE INDEX idx_activity_log_entity ON activity_log(entity_type, entity_id);
CREATE INDEX idx_activity_log_created ON activity_log(created_at);

-- Triggers for automatic updates

-- Update circuit rating when new review is added
DELIMITER //
CREATE TRIGGER update_circuit_rating_after_review
AFTER INSERT ON reviews
FOR EACH ROW
BEGIN
    UPDATE circuits 
    SET 
        rating = (
            SELECT COALESCE(AVG(rating), 0) 
            FROM reviews 
            WHERE circuit_id = NEW.circuit_id AND status = 'approved'
        ),
        review_count = (
            SELECT COUNT(*) 
            FROM reviews 
            WHERE circuit_id = NEW.circuit_id AND status = 'approved'
        )
    WHERE id = NEW.circuit_id;
END//
DELIMITER ;

-- Update circuit booking count
DELIMITER //
CREATE TRIGGER update_circuit_booking_count
AFTER INSERT ON bookings
FOR EACH ROW
BEGIN
    UPDATE circuits 
    SET booking_count = booking_count + 1
    WHERE id = NEW.circuit_id;
END//
DELIMITER ;

-- Insert sample data with enhanced information
INSERT INTO users (email, password, first_name, last_name, phone, role, nationality, loyalty_points, is_verified) VALUES
('admin@madagascartravel.mg', '$2a$10$rOzJqQZQZQZQZQZQZQZQZOzJqQZQZQZQZQZQZQZQZQZQZQZQZQZQZQZQZQZQZQZQZQ', 'Admin', 'User', '+261 34 12 345 67', 'admin', 'Madagascar', 1000, TRUE),
('client@madagascartravel.mg', '$2a$10$rOzJqQZQZQZQZQZQZQZQZOzJqQZQZQZQZQZQZQZQZQZQZQZQZQZQZQZQZQZQZQ', 'Client', 'User', '+261 34 12 345 68', 'client', 'France', 250, TRUE);

INSERT INTO circuits (name, slug, description, short_description, price, original_price, duration_days, duration_nights, max_participants, min_participants, featured_image, difficulty, category, tags, status, is_featured, rating, review_count, booking_count, departure_locations, included_items, excluded_items, meeting_point, what_to_bring, best_season) VALUES
('Andasibe Discovery', 'andasibe-discovery', 
'Explore the famous Andasibe National Park and discover the incredible lemurs and lush rainforest. This 3-day adventure takes you deep into Madagascar''s most famous national park, home to the Indri indri, the largest lemur species. You''ll also visit the Vakona Reserve and meet local communities.', 
'3-day lemur watching adventure in Andasibe National Park', 
250.00, 300.00, 3, 2, 12, 2, 
'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=600&q=80', 
'easy', 'adventure', 
'["lemurs", "rainforest", "wildlife", "nature"]', 
'active', TRUE, 4.5, 12, 45, 
'["Antananarivo", "Andasibe"]', 
'["Transportation", "Guide", "Park entrance fees", "Accommodation", "Meals"]', 
'["Drinks", "Personal expenses", "Travel insurance"]', 
'Andasibe Village main gate', 
'Comfortable walking shoes, rain jacket, insect repellent, camera, binoculars', 
'April to November'),

('Allée des Baobabs', 'allee-des-baobabs', 
'Walk among the majestic baobab trees and witness one of Madagascar''s most iconic landscapes. This day trip takes you to the famous Avenue of the Baobabs near Morondava, where you can watch the spectacular sunset and learn about these ancient trees.', 
'Day trip to the iconic baobab avenue with sunset viewing', 
180.00, 200.00, 1, 0, 20, 1, 
'https://images.unsplash.com/photo-1577531269584-f8d0228bf3e2?w=600&q=80', 
'easy', 'cultural', 
'["baobabs", "sunset", "photography", "landscape"]', 
'active', TRUE, 4.8, 28, 120, 
'["Morondava"]', 
'["Transportation", "Guide", "Entrance fees", "Snacks"]', 
'["Lunch", "Personal expenses"]', 
'Morondava hotel lobby', 
'Camera, sunscreen, hat, comfortable clothes', 
'May to October'),

('Paradis Nosy Be', 'paradis-nosy-be', 
'Relax on the beautiful beaches of Nosy Be and enjoy water activities and island hopping. This 5-day tropical paradise experience includes snorkeling, diving, and visits to nearby islands like Nosy Komba and Nosy Tanikely.', 
'5-day beach paradise with water sports and island hopping', 
450.00, 550.00, 5, 4, 15, 2, 
'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=600&q=80', 
'medium', 'relaxation', 
'["beach", "snorkeling", "diving", "islands", "tropical"]', 
'active', TRUE, 4.7, 35, 78, 
'["Nosy Be", "Hell-Ville"]', 
'["Hotel accommodation", "Boat transfers", "Snorkeling gear", "Meals", "Guide"]', 
'["Alcoholic beverages", "Personal expenses", "Travel insurance"]', 
'Hell-Ville port', 
'Swimsuit, sunscreen, towel, underwater camera', 
'April to December'),

('Tsingy de Bemaraha', 'tsingy-bemaraha', 
'Adventure through the dramatic limestone pinnacles of the Tsingy de Bemaraha National Park. This challenging 4-day trek takes you across suspension bridges and through narrow canyons in one of Madagascar''s most spectacular UNESCO World Heritage sites.', 
'4-day challenging trek through dramatic limestone formations', 
650.00, 750.00, 4, 3, 8, 2, 
'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=600&q=80', 
'hard', 'adventure', 
'["tsingy", "trekking", "unesco", "adventure", "limestone"]', 
'active', TRUE, 4.9, 18, 32, 
'["Morondava", "Bekopaka"]', 
'["All transportation", "Guide", "Park fees", "Camping equipment", "All meals", "Safety equipment"]', 
'["Personal snacks", "Alcoholic beverages", "Tips"]', 
'Morondava hotel', 
'Hiking boots, headlamp, gloves, warm clothing, first aid kit', 
'April to November');

-- Insert FAQ data
INSERT INTO faq (question, answer, category, order_index, is_active) VALUES
('What is the best time to visit Madagascar?', 'The best time to visit Madagascar is during the dry season from April to November. However, different regions have different optimal times depending on what you want to see and do.', 'general', 1, TRUE),
('Do I need a visa to visit Madagascar?', 'Most visitors need a visa to enter Madagascar. You can obtain a visa on arrival for stays up to 30 days, or apply for an e-visa before your trip for longer stays.', 'general', 2, TRUE),
('Is Madagascar safe for tourists?', 'Madagascar is generally safe for tourists, but like any destination, it\'s important to take normal safety precautions. We recommend using reputable guides and avoiding isolated areas at night.', 'safety', 3, TRUE),
('What currency is used in Madagascar?', 'The official currency is the Malagasy Ariary (MGA). Euros and US dollars are accepted in some tourist areas, but it\'s best to have local currency.', 'general', 4, TRUE),
('What type of accommodation is available?', 'We offer a range of accommodations from budget guesthouses to luxury lodges. All our selected accommodations meet high standards of cleanliness and comfort.', 'accommodation', 5, TRUE);

-- Insert system settings
INSERT INTO system_settings (key_name, value, description, type, is_public) VALUES
('site_name', 'Madagascar Travel Agency', 'Site name displayed throughout the application', 'string', TRUE),
('contact_email', 'contact@madagascartravel.mg', 'Main contact email address', 'string', TRUE),
('contact_phone', '+261 34 12 345 67', 'Main contact phone number', 'string', TRUE),
('company_address', 'Andasibe, Moramanga, Madagascar', 'Company physical address', 'string', TRUE),
('booking_confirmation_required', 'true', 'Whether booking confirmation is required before payment', 'boolean', FALSE),
('max_booking_participants', '20', 'Maximum number of participants per booking', 'number', FALSE),
('cancellation_policy_days', '7', 'Number of days before which cancellation is free', 'number', TRUE),
('loyalty_points_per_booking', '10', 'Loyalty points earned per booking', 'number', FALSE);
