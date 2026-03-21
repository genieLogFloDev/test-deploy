-- Madagascar Travel Agency Database Schema
-- MySQL Database

-- Create database
CREATE DATABASE IF NOT EXISTS madagascar_travel;
USE madagascar_travel;

-- Users table
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    role ENUM('admin', 'client') DEFAULT 'client',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Circuits table
CREATE TABLE circuits (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    duration_days INT NOT NULL DEFAULT 1,
    max_participants INT,
    featured_image VARCHAR(500),
    difficulty ENUM('easy', 'medium', 'hard') DEFAULT 'easy',
    status ENUM('active', 'inactive') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Bookings table
CREATE TABLE bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    circuit_id INT NOT NULL,
    start_date DATE NOT NULL,
    num_participants INT NOT NULL CHECK (num_participants > 0),
    total_price DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    status ENUM('pending', 'confirmed', 'cancelled') DEFAULT 'pending',
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (circuit_id) REFERENCES circuits(id) ON DELETE RESTRICT
);

-- Booking participants table
CREATE TABLE booking_participants (
    id INT AUTO_INCREMENT PRIMARY KEY,
    booking_id INT NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE
);

-- Contact messages table
CREATE TABLE contact_messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    subject VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    status ENUM('new', 'read', 'replied') DEFAULT 'new',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create indexes
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_bookings_user_id ON bookings(user_id);
CREATE INDEX idx_bookings_circuit_id ON bookings(circuit_id);
CREATE INDEX idx_bookings_status ON bookings(status);
CREATE INDEX idx_circuits_status ON circuits(status);
CREATE INDEX idx_booking_participants_booking_id ON booking_participants(booking_id);

-- Insert sample data
INSERT INTO users (email, password, full_name, phone, role) VALUES
('admin@madagascartravel.mg', '$2a$10$rOzJqQZQZQZQZQZQZQZQZOzJqQZQZQZQZQZQZQZQZQZQZQZQZQZQZQZQZQZQZQZQ', 'Admin User', '+261 34 12 345 67', 'admin'),
('client@madagascartravel.mg', '$2a$10$rOzJqQZQZQZQZQZQZQZQZOzJqQZQZQZQZQZQZQZQZQZQZQZQZQZQZQZQZQZQZQZQ', 'Client User', '+261 34 12 345 68', 'client');

INSERT INTO circuits (name, description, price, duration_days, max_participants, featured_image, difficulty, status) VALUES
('Andasibe Discovery', 'Explore the famous Andasibe National Park and discover the incredible lemurs and lush rainforest.', 250.00, 3, 12, 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=600&q=80', 'easy', 'active'),
('Allée des Baobabs', 'Walk among the majestic baobab trees and witness one of Madagascar\'s most iconic landscapes.', 180.00, 1, 20, 'https://images.unsplash.com/photo-1577531269584-f8d0228bf3e2?w=600&q=80', 'easy', 'active'),
('Paradis Nosy Be', 'Relax on the beautiful beaches of Nosy Be and enjoy water activities and island hopping.', 450.00, 5, 15, 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=600&q=80', 'medium', 'active'),
('Tsingy de Bemaraha', 'Adventure through the dramatic limestone pinnacles of the Tsingy de Bemaraha National Park.', 650.00, 4, 8, 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=600&q=80', 'hard', 'active');
