-- Madagascar Travel Agency Complete Database Schema with All Relations
-- MySQL Database with Complete Functionality and Relationships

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
    role ENUM('admin', 'client', 'guide', 'driver') DEFAULT 'client',
    avatar VARCHAR(500),
    date_of_birth DATE,
    nationality VARCHAR(100),
    passport_number VARCHAR(50),
    emergency_contact_name VARCHAR(255),
    emergency_contact_phone VARCHAR(20),
    preferences JSON, -- Dietary restrictions, accessibility needs, etc.
    loyalty_points INT DEFAULT 0,
    is_verified BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    last_login TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Guides table - Enhanced with user relationship
CREATE TABLE guides (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT UNIQUE, -- Link to users table for guide accounts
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
    hourly_rate DECIMAL(8,2),
    status ENUM('active', 'inactive', 'available', 'unavailable') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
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
    created_by INT, -- Admin who created the circuit
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL
);

-- Circuit guides relationship - Many-to-many
CREATE TABLE circuit_guides (
    id INT AUTO_INCREMENT PRIMARY KEY,
    circuit_id INT NOT NULL,
    guide_id INT NOT NULL,
    role ENUM('lead', 'assistant', 'driver') DEFAULT 'lead',
    assigned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (circuit_id) REFERENCES circuits(id) ON DELETE CASCADE,
    FOREIGN KEY (guide_id) REFERENCES guides(id) ON DELETE CASCADE,
    UNIQUE KEY unique_circuit_guide (circuit_id, guide_id)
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
    status ENUM('pending', 'confirmed', 'paid', 'cancelled', 'refunded', 'completed') DEFAULT 'pending',
    payment_status ENUM('pending', 'paid', 'refunded', 'failed', 'partial') DEFAULT 'pending',
    payment_method ENUM('credit_card', 'bank_transfer', 'cash', 'mobile_money', 'paypal') DEFAULT 'credit_card',
    payment_id VARCHAR(255), -- Payment gateway transaction ID
    notes TEXT,
    special_requests TEXT,
    pickup_location VARCHAR(255),
    pickup_time TIME,
    guide_assigned BOOLEAN DEFAULT FALSE,
    lead_guide_id INT NULL, -- Reference to guides table
    cancellation_reason TEXT,
    cancellation_date TIMESTAMP NULL,
    refund_amount DECIMAL(10,2) DEFAULT 0.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (circuit_id) REFERENCES circuits(id) ON DELETE RESTRICT,
    FOREIGN KEY (lead_guide_id) REFERENCES guides(id) ON DELETE SET NULL
);

-- Booking participants table - Enhanced with detailed info
CREATE TABLE booking_participants (
    id INT AUTO_INCREMENT PRIMARY KEY,
    booking_id INT NOT NULL,
    user_id INT NULL, -- If participant is a registered user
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
    is_primary BOOLEAN DEFAULT FALSE, -- Primary booker
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Reviews table - Enhanced with relationships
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
    response_by INT NULL, -- Admin who responded
    response_date TIMESTAMP NULL,
    status ENUM('pending', 'approved', 'rejected', 'flagged') DEFAULT 'pending',
    helpful_count INT DEFAULT 0,
    reported_count INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (circuit_id) REFERENCES circuits(id) ON DELETE CASCADE,
    FOREIGN KEY (response_by) REFERENCES users(id) ON DELETE SET NULL
);

-- Review helpful votes
CREATE TABLE review_helpful_votes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    review_id INT NOT NULL,
    user_id INT NOT NULL,
    is_helpful BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (review_id) REFERENCES reviews(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY unique_review_vote (review_id, user_id)
);

-- Wishlist table - Enhanced
CREATE TABLE wishlist (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    circuit_id INT NOT NULL,
    added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (circuit_id) REFERENCES circuits(id) ON DELETE CASCADE,
    UNIQUE KEY unique_wishlist (user_id, circuit_id)
);

-- Payments table - Enhanced with relationships
CREATE TABLE payments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    booking_id INT NOT NULL,
    user_id INT NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    payment_method ENUM('credit_card', 'bank_transfer', 'cash', 'mobile_money', 'paypal') NOT NULL,
    payment_status ENUM('pending', 'completed', 'failed', 'refunded', 'cancelled') DEFAULT 'pending',
    transaction_id VARCHAR(255),
    gateway_response JSON, -- Full response from payment gateway
    payment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    refund_date TIMESTAMP NULL,
    refund_reason TEXT,
    processed_by INT NULL, -- Admin who processed refund
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (processed_by) REFERENCES users(id) ON DELETE SET NULL
);

-- Notifications table - Enhanced
CREATE TABLE notifications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    type ENUM('booking_confirmed', 'booking_cancelled', 'payment_received', 'payment_failed', 'review_request', 'promotional', 'system', 'reminder') NOT NULL,
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    data JSON, -- Additional data related to notification
    is_read BOOLEAN DEFAULT FALSE,
    email_sent BOOLEAN DEFAULT FALSE,
    sms_sent BOOLEAN DEFAULT FALSE,
    push_sent BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    read_at TIMESTAMP NULL,
    expires_at TIMESTAMP NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Contact messages table - Enhanced
CREATE TABLE contact_messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    user_id INT NULL, -- If from registered user
    subject VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    category ENUM('general', 'booking', 'complaint', 'partnership', 'technical', 'emergency') DEFAULT 'general',
    priority ENUM('low', 'medium', 'high', 'urgent') DEFAULT 'medium',
    status ENUM('new', 'read', 'in_progress', 'replied', 'closed', 'escalated') DEFAULT 'new',
    assigned_to INT NULL, -- Admin user assigned to handle
    response TEXT,
    response_by INT NULL, -- Admin who responded
    response_date TIMESTAMP NULL,
    internal_notes TEXT, -- Notes visible only to admins
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    FOREIGN KEY (assigned_to) REFERENCES users(id) ON DELETE SET NULL,
    FOREIGN KEY (response_by) REFERENCES users(id) ON DELETE SET NULL
);

-- FAQ table - Enhanced
CREATE TABLE faq (
    id INT AUTO_INCREMENT PRIMARY KEY,
    question VARCHAR(500) NOT NULL,
    answer TEXT NOT NULL,
    category VARCHAR(100),
    order_index INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_by INT NULL, -- Admin who created
    updated_by INT NULL, -- Admin who last updated
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL,
    FOREIGN KEY (updated_by) REFERENCES users(id) ON DELETE SET NULL
);

-- Newsletter subscribers table - Enhanced
CREATE TABLE newsletter_subscribers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    user_id INT NULL, -- If subscriber is also a registered user
    first_name VARCHAR(255),
    last_name VARCHAR(255),
    preferences JSON, -- Types of content they're interested in
    is_active BOOLEAN DEFAULT TRUE,
    unsubscribe_token VARCHAR(255) UNIQUE,
    unsubscribed_at TIMESTAMP NULL,
    unsubscribe_reason TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Email campaigns table - NEW
CREATE TABLE email_campaigns (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    subject VARCHAR(255) NOT NULL,
    content TEXT,
    type ENUM('newsletter', 'promotion', 'announcement', 'welcome') DEFAULT 'newsletter',
    status ENUM('draft', 'scheduled', 'sending', 'sent', 'paused', 'failed') DEFAULT 'draft',
    target_audience JSON, -- Segmentation criteria
    sent_count INT DEFAULT 0,
    open_count INT DEFAULT 0,
    click_count INT DEFAULT 0,
    bounce_count INT DEFAULT 0,
    unsubscribe_count INT DEFAULT 0,
    scheduled_for TIMESTAMP NULL,
    sent_at TIMESTAMP NULL,
    created_by INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE CASCADE
);

-- Email campaign deliveries - NEW
CREATE TABLE email_campaign_deliveries (
    id INT AUTO_INCREMENT PRIMARY KEY,
    campaign_id INT NOT NULL,
    subscriber_id INT NOT NULL,
    email VARCHAR(255) NOT NULL,
    status ENUM('pending', 'sent', 'delivered', 'opened', 'clicked', 'bounced', 'unsubscribed') DEFAULT 'pending',
    sent_at TIMESTAMP NULL,
    delivered_at TIMESTAMP NULL,
    opened_at TIMESTAMP NULL,
    clicked_at TIMESTAMP NULL,
    bounced_at TIMESTAMP NULL,
    error_message TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (campaign_id) REFERENCES email_campaigns(id) ON DELETE CASCADE,
    FOREIGN KEY (subscriber_id) REFERENCES newsletter_subscribers(id) ON DELETE CASCADE
);

-- Inventory items table - NEW
CREATE TABLE inventory_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    sku VARCHAR(100) UNIQUE NOT NULL,
    description TEXT,
    category VARCHAR(100),
    quantity INT DEFAULT 0,
    min_stock INT DEFAULT 0,
    max_stock INT DEFAULT 0,
    unit VARCHAR(50) DEFAULT 'unit',
    unit_price DECIMAL(10,2) DEFAULT 0.00,
    supplier VARCHAR(255),
    location VARCHAR(255),
    status ENUM('active', 'inactive', 'discontinued') DEFAULT 'active',
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Stock movements table - NEW
CREATE TABLE stock_movements (
    id INT AUTO_INCREMENT PRIMARY KEY,
    item_id INT NOT NULL,
    movement_type ENUM('in', 'out', 'adjustment', 'transfer') NOT NULL,
    quantity INT NOT NULL,
    reason VARCHAR(255),
    reference VARCHAR(255), -- Purchase order, booking ID, etc.
    operator_id INT NOT NULL, -- Who performed the movement
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (item_id) REFERENCES inventory_items(id) ON DELETE CASCADE,
    FOREIGN KEY (operator_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Content management table - NEW
CREATE TABLE content_pages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    content TEXT,
    excerpt VARCHAR(500),
    type ENUM('page', 'blog', 'article', 'news') DEFAULT 'page',
    status ENUM('draft', 'published', 'archived') DEFAULT 'draft',
    featured_image VARCHAR(500),
    author_id INT NOT NULL,
    seo_title VARCHAR(255),
    seo_description VARCHAR(500),
    tags JSON,
    published_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE CASCADE
);

-- System settings table - Enhanced
CREATE TABLE system_settings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    key_name VARCHAR(100) UNIQUE NOT NULL,
    value TEXT,
    description TEXT,
    type ENUM('string', 'number', 'boolean', 'json') DEFAULT 'string',
    is_public BOOLEAN DEFAULT FALSE, -- Whether this setting should be exposed to frontend
    updated_by INT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (updated_by) REFERENCES users(id) ON DELETE SET NULL
);

-- Activity log table - Enhanced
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

-- User sessions table - NEW
CREATE TABLE user_sessions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    session_token VARCHAR(255) UNIQUE NOT NULL,
    ip_address VARCHAR(45),
    user_agent TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    expires_at TIMESTAMP NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_activity TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Enhanced indexes for performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_status ON users(is_active);
CREATE INDEX idx_users_verified ON users(is_verified);
CREATE INDEX idx_users_loyalty ON users(loyalty_points);

CREATE INDEX idx_guides_user_id ON guides(user_id);
CREATE INDEX idx_guides_status ON guides(status);
CREATE INDEX idx_guides_rating ON guides(rating);
CREATE INDEX idx_guides_availability ON guides(status);

CREATE INDEX idx_circuits_slug ON circuits(slug);
CREATE INDEX idx_circuits_status ON circuits(status);
CREATE INDEX idx_circuits_category ON circuits(category);
CREATE INDEX idx_circuits_featured ON circuits(is_featured);
CREATE INDEX idx_circuits_rating ON circuits(rating);
CREATE INDEX idx_circuits_price ON circuits(price);
CREATE INDEX idx_circuits_created_by ON circuits(created_by);

CREATE INDEX idx_circuit_guides_circuit ON circuit_guides(circuit_id);
CREATE INDEX idx_circuit_guides_guide ON circuit_guides(guide_id);

CREATE INDEX idx_bookings_user_id ON bookings(user_id);
CREATE INDEX idx_bookings_circuit_id ON bookings(circuit_id);
CREATE INDEX idx_bookings_status ON bookings(status);
CREATE INDEX idx_bookings_payment_status ON bookings(payment_status);
CREATE INDEX idx_bookings_start_date ON bookings(start_date);
CREATE INDEX idx_bookings_reference ON bookings(booking_reference);
CREATE INDEX idx_bookings_lead_guide ON bookings(lead_guide_id);

CREATE INDEX idx_booking_participants_booking_id ON booking_participants(booking_id);
CREATE INDEX idx_booking_participants_email ON booking_participants(email);
CREATE INDEX idx_booking_participants_user_id ON booking_participants(user_id);

CREATE INDEX idx_reviews_circuit_id ON reviews(circuit_id);
CREATE INDEX idx_reviews_user_id ON reviews(user_id);
CREATE INDEX idx_reviews_status ON reviews(status);
CREATE INDEX idx_reviews_rating ON reviews(rating);
CREATE INDEX idx_reviews_response_by ON reviews(response_by);

CREATE INDEX idx_review_helpful_review ON review_helpful_votes(review_id);
CREATE INDEX idx_review_helpful_user ON review_helpful_votes(user_id);

CREATE INDEX idx_wishlist_user_id ON wishlist(user_id);
CREATE INDEX idx_wishlist_circuit_id ON wishlist(circuit_id);

CREATE INDEX idx_payments_booking_id ON payments(booking_id);
CREATE INDEX idx_payments_user_id ON payments(user_id);
CREATE INDEX idx_payments_status ON payments(payment_status);

CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_read ON notifications(is_read);
CREATE INDEX idx_notifications_type ON notifications(type);
CREATE INDEX idx_notifications_expires ON notifications(expires_at);

CREATE INDEX idx_contact_messages_status ON contact_messages(status);
CREATE INDEX idx_contact_messages_category ON contact_messages(category);
CREATE INDEX idx_contact_messages_priority ON contact_messages(priority);
CREATE INDEX idx_contact_messages_assigned ON contact_messages(assigned_to);

CREATE INDEX idx_faq_category ON faq(category);
CREATE INDEX idx_faq_active ON faq(is_active);

CREATE INDEX idx_newsletter_subscribers_user_id ON newsletter_subscribers(user_id);
CREATE INDEX idx_newsletter_subscribers_active ON newsletter_subscribers(is_active);

CREATE INDEX idx_email_campaigns_status ON email_campaigns(status);
CREATE INDEX idx_email_campaigns_created_by ON email_campaigns(created_by);

CREATE INDEX idx_email_deliveries_campaign ON email_campaign_deliveries(campaign_id);
CREATE INDEX idx_email_deliveries_subscriber ON email_campaign_deliveries(subscriber_id);
CREATE INDEX idx_email_deliveries_status ON email_campaign_deliveries(status);

CREATE INDEX idx_inventory_items_category ON inventory_items(category);
CREATE INDEX idx_inventory_items_status ON inventory_items(status);
CREATE INDEX idx_inventory_items_sku ON inventory_items(sku);

CREATE INDEX idx_stock_movements_item ON stock_movements(item_id);
CREATE INDEX idx_stock_movements_operator ON stock_movements(operator_id);
CREATE INDEX idx_stock_movements_type ON stock_movements(movement_type);

CREATE INDEX idx_content_pages_slug ON content_pages(slug);
CREATE INDEX idx_content_pages_type ON content_pages(type);
CREATE INDEX idx_content_pages_status ON content_pages(status);
CREATE INDEX idx_content_pages_author ON content_pages(author_id);

CREATE INDEX idx_system_settings_public ON system_settings(is_public);

CREATE INDEX idx_activity_log_user_id ON activity_log(user_id);
CREATE INDEX idx_activity_log_entity ON activity_log(entity_type, entity_id);
CREATE INDEX idx_activity_log_created ON activity_log(created_at);

CREATE INDEX idx_user_sessions_user ON user_sessions(user_id);
CREATE INDEX idx_user_sessions_token ON user_sessions(session_token);
CREATE INDEX idx_user_sessions_active ON user_sessions(is_active);
CREATE INDEX idx_user_sessions_expires ON user_sessions(expires_at);

-- Enhanced triggers for automatic updates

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

-- Update circuit rating when review is updated
DELIMITER //
CREATE TRIGGER update_circuit_rating_after_review_update
AFTER UPDATE ON reviews
FOR EACH ROW
BEGIN
    IF OLD.status != NEW.status OR OLD.rating != NEW.rating THEN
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
    END IF;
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

-- Update circuit booking count on cancellation
DELIMITER //
CREATE TRIGGER update_circuit_booking_count_on_cancel
AFTER UPDATE ON bookings
FOR EACH ROW
BEGIN
    IF OLD.status != 'cancelled' AND NEW.status = 'cancelled' THEN
        UPDATE circuits 
        SET booking_count = booking_count - 1
        WHERE id = NEW.circuit_id;
    END IF;
END//
DELIMITER ;

-- Update user loyalty points on booking completion
DELIMITER //
CREATE TRIGGER update_user_loyalty_points
AFTER UPDATE ON bookings
FOR EACH ROW
BEGIN
    IF OLD.status != 'completed' AND NEW.status = 'completed' THEN
        UPDATE users 
        SET loyalty_points = loyalty_points + 10
        WHERE id = NEW.user_id;
    END IF;
END//
DELIMITER ;

-- Log activity for important changes
DELIMITER //
CREATE TRIGGER log_booking_activity
AFTER INSERT ON bookings
FOR EACH ROW
BEGIN
    INSERT INTO activity_log (user_id, action, entity_type, entity_id, new_values)
    VALUES (NEW.user_id, 'booking_created', 'booking', NEW.id, JSON_OBJECT(
        'booking_reference', NEW.booking_reference,
        'circuit_id', NEW.circuit_id,
        'total_price', NEW.total_price,
        'status', NEW.status
    ));
END//
DELIMITER ;

-- Insert sample data with enhanced information
INSERT INTO users (email, password, first_name, last_name, phone, role, nationality, loyalty_points, is_verified, is_active) VALUES
('admin@madagascartravel.mg', '$2a$10$rOzJqQZQZQZQZQZQZQZQZOzJqQZQZQZQZQZQZQZQZQZQZQZQZQZQZQZQZQZQZQZQ', 'Admin', 'User', '+261 34 12 345 67', 'admin', 'Madagascar', 1000, TRUE, TRUE),
('client@madagascartravel.mg', '$2a$10$rOzJqQZQZQZQZQZQZQZQZOzJqQZQZQZQZQZQZQZQZQZQZQZQZQZQZQZQZQZQZQ', 'Client', 'User', '+261 34 12 345 68', 'client', 'France', 250, TRUE, TRUE),
('guide@madagascartravel.mg', '$2a$10$rOzJqQZQZQZQZQZQZQZQZOzJqQZQZQZQZQZQZQZQZQZQZQZQZQZQZQZQZQZQZQ', 'Guide', 'Professional', '+261 34 12 345 69', 'guide', 'Madagascar', 500, TRUE, TRUE);

-- Insert guides data
INSERT INTO guides (user_id, full_name, email, phone, languages, specialties, bio, rating, experience_years, status) VALUES
(3, 'Guide Professional', 'guide@madagascartravel.mg', '+261 34 12 345 69', 
'["French", "English", "Malagasy"]', 
'["wildlife", "culture", "adventure"]', 
'Experienced guide with 10+ years of expertise in Madagascar wildlife and culture.', 
4.8, 10, 'active');

-- Insert circuits data
INSERT INTO circuits (name, slug, description, short_description, price, original_price, duration_days, duration_nights, max_participants, min_participants, featured_image, difficulty, category, tags, status, is_featured, rating, review_count, booking_count, departure_locations, included_items, excluded_items, meeting_point, what_to_bring, best_season, created_by) VALUES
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
'April to November', 1),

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
'May to October', 1),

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
'April to December', 1),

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
'April to November', 1);

-- Assign guides to circuits
INSERT INTO circuit_guides (circuit_id, guide_id, role) VALUES
(1, 1, 'lead'),
(2, 1, 'lead'),
(3, 1, 'lead'),
(4, 1, 'lead');

-- Insert FAQ data
INSERT INTO faq (question, answer, category, order_index, is_active, created_by) VALUES
('What is the best time to visit Madagascar?', 'The best time to visit Madagascar is during the dry season from April to November. However, different regions have different optimal times depending on what you want to see and do.', 'general', 1, TRUE, 1),
('Do I need a visa to visit Madagascar?', 'Most visitors need a visa to enter Madagascar. You can obtain a visa on arrival for stays up to 30 days, or apply for an e-visa before your trip for longer stays.', 'general', 2, TRUE, 1),
('Is Madagascar safe for tourists?', 'Madagascar is generally safe for tourists, but like any destination, it\'s important to take normal safety precautions. We recommend using reputable guides and avoiding isolated areas at night.', 'safety', 3, TRUE, 1),
('What currency is used in Madagascar?', 'The official currency is the Malagasy Ariary (MGA). Euros and US dollars are accepted in some tourist areas, but it\'s best to have local currency.', 'general', 4, TRUE, 1),
('What type of accommodation is available?', 'We offer a range of accommodations from budget guesthouses to luxury lodges. All our selected accommodations meet high standards of cleanliness and comfort.', 'accommodation', 5, TRUE, 1);

-- Insert system settings
INSERT INTO system_settings (key_name, value, description, type, is_public, updated_by) VALUES
('site_name', 'Madagascar Travel Agency', 'Site name displayed throughout the application', 'string', TRUE, 1),
('contact_email', 'contact@madagascartravel.mg', 'Main contact email address', 'string', TRUE, 1),
('contact_phone', '+261 34 12 345 67', 'Main contact phone number', 'string', TRUE, 1),
('company_address', 'Andasibe, Moramanga, Madagascar', 'Company physical address', 'string', TRUE, 1),
('booking_confirmation_required', 'true', 'Whether booking confirmation is required before payment', 'boolean', FALSE, 1),
('max_booking_participants', '20', 'Maximum number of participants per booking', 'number', FALSE, 1),
('cancellation_policy_days', '7', 'Number of days before which cancellation is free', 'number', TRUE, 1),
('loyalty_points_per_booking', '10', 'Loyalty points earned per booking', 'number', FALSE, 1);

-- Insert inventory items
INSERT INTO inventory_items (name, sku, description, category, quantity, min_stock, max_stock, unit, unit_price, supplier, location, status) VALUES
('Bouteilles d\'eau 1.5L', 'EAU-001', 'Eau minérale en bouteilles de 1.5L', 'Boissons', 150, 50, 500, 'unités', 1.50, 'Eau Pure Madagascar', 'Entrepôt A - Zone 1', 'active'),
('Kits de premiers secours', 'MED-001', 'Kits complets de premiers secours pour les circuits', 'Médical', 15, 20, 100, 'kits', 25.00, 'Medical Supplies Ltd', 'Entrepôt B - Zone 2', 'active'),
('Cartes routières Madagascar', 'MAP-001', 'Cartes routières détaillées de Madagascar', 'Documentation', 0, 10, 100, 'unités', 8.00, 'Carto Madagascar', 'Entrepôt A - Zone 3', 'active');

-- Insert newsletter subscribers
INSERT INTO newsletter_subscribers (email, first_name, last_name, preferences, is_active) VALUES
('newsletter@madagascartravel.mg', 'Newsletter', 'Subscriber', '["newsletter", "promotions"]', TRUE),
('client@madagascartravel.mg', 'Client', 'User', '["newsletter", "promotions", "new_circuits"]', TRUE);

-- Insert content pages
INSERT INTO content_pages (title, slug, content, excerpt, type, status, author_id, seo_title, seo_description, tags) VALUES
('About Madagascar Travel Agency', 'about', '<h1>About Us</h1><p>We are Madagascar\'s premier travel agency...</p>', 'Learn more about Madagascar Travel Agency', 'page', 'published', 1, 'About Madagascar Travel Agency', 'Discover the story behind Madagascar\'s leading travel agency', '["about", "company", "madagascar"]'),
('Travel Tips for Madagascar', 'travel-tips', '<h1>Travel Tips</h1><p>Essential tips for traveling to Madagascar...</p>', 'Important travel information for your Madagascar adventure', 'article', 'published', 1, 'Travel Tips for Madagascar', 'Essential tips and advice for your Madagascar trip', '["travel", "tips", "advice", "madagascar"]');

-- Insert sample bookings
INSERT INTO bookings (booking_reference, user_id, circuit_id, start_date, end_date, num_participants, total_price, status, payment_status, pickup_location) VALUES
('MTA-2024-001', 2, 1, '2024-04-15', '2024-04-17', 2, 500.00, 'confirmed', 'paid', 'Antananarivo Hotel'),
('MTA-2024-002', 2, 2, '2024-04-20', '2024-04-20', 1, 180.00, 'pending', 'pending', 'Morondava Hotel');

-- Insert booking participants
INSERT INTO booking_participants (booking_id, full_name, email, phone, is_primary) VALUES
(1, 'Client User', 'client@madagascartravel.mg', '+261 34 12 345 68', TRUE),
(1, 'Friend User', 'friend@email.com', '+261 34 12 345 69', FALSE),
(2, 'Client User', 'client@madagascartravel.mg', '+261 34 12 345 68', TRUE);

-- Insert sample reviews
INSERT INTO reviews (booking_id, user_id, circuit_id, rating, title, review, status) VALUES
(1, 2, 1, 5, 'Amazing experience!', 'The Andasibe Discovery tour was absolutely incredible. Our guide was knowledgeable and the lemurs were amazing to see in their natural habitat.', 'approved'),
(1, 2, 2, 4, 'Beautiful baobabs', 'The Avenue of the Baobabs was breathtaking. The sunset view was spectacular and our guide provided great information about the trees.', 'approved');

-- Insert sample payments
INSERT INTO payments (booking_id, user_id, amount, payment_method, payment_status, transaction_id) VALUES
(1, 2, 500.00, 'credit_card', 'completed', 'txn_1234567890'),
(2, 2, 180.00, 'paypal', 'pending', 'txn_0987654321');

-- Insert sample notifications
INSERT INTO notifications (user_id, type, title, message, data) VALUES
(2, 'booking_confirmed', 'Booking Confirmed', 'Your booking MTA-2024-001 has been confirmed!', '{"booking_reference": "MTA-2024-001", "circuit_name": "Andasibe Discovery"}'),
(2, 'payment_received', 'Payment Received', 'We have received your payment for booking MTA-2024-001', '{"booking_reference": "MTA-2024-001", "amount": 500.00}');

-- Insert sample stock movements
INSERT INTO stock_movements (item_id, movement_type, quantity, reason, operator_id) VALUES
(1, 'in', 50, 'Initial stock', 1),
(2, 'in', 20, 'Initial stock', 1),
(3, 'in', 10, 'Initial stock', 1);

-- Insert sample email campaigns
INSERT INTO email_campaigns (name, subject, type, status, target_audience, created_by) VALUES
('Newsletter March 2024', 'Discover Madagascar This Spring!', 'newsletter', 'sent', '{"all_subscribers": true}', 1),
('Special Promotion', '20% Off All Circuits!', 'promotion', 'draft', '{"active_clients": true}', 1);

COMMIT;
