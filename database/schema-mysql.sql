-- ============================================================
-- Easy Riders Car Rental - MySQL Schema
-- Mirrors JPA entities: User, Car, Booking
-- ============================================================

CREATE DATABASE IF NOT EXISTS easy_riders
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE easy_riders;

CREATE TABLE IF NOT EXISTS users (
    id BIGINT NOT NULL AUTO_INCREMENT,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(25) NOT NULL,
    license_number VARCHAR(50) DEFAULT NULL,
    role VARCHAR(20) NOT NULL,
    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    PRIMARY KEY (id),
    CONSTRAINT uk_users_email UNIQUE (email),
    CONSTRAINT chk_users_role CHECK (role IN ('USER', 'ADMIN'))
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS cars (
    id BIGINT NOT NULL AUTO_INCREMENT,
    brand VARCHAR(60) NOT NULL,
    model VARCHAR(80) NOT NULL,
    model_year INT NOT NULL,
    category VARCHAR(40) NOT NULL,
    transmission VARCHAR(25) NOT NULL,
    fuel_type VARCHAR(25) NOT NULL,
    seats INT NOT NULL,
    license_plate VARCHAR(30) NOT NULL,
    price_per_day DECIMAL(10, 2) NOT NULL,
    location VARCHAR(80) NOT NULL,
    image_url VARCHAR(255) DEFAULT NULL,
    available TINYINT(1) NOT NULL DEFAULT 1,
    description VARCHAR(600) DEFAULT NULL,
    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    PRIMARY KEY (id),
    CONSTRAINT uk_cars_license_plate UNIQUE (license_plate),
    INDEX idx_cars_category (category),
    INDEX idx_cars_available (available)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS bookings (
    id BIGINT NOT NULL AUTO_INCREMENT,
    booking_reference VARCHAR(30) NOT NULL,
    user_id BIGINT NOT NULL,
    car_id BIGINT NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    total_days INT NOT NULL,
    total_price DECIMAL(12, 2) NOT NULL,
    pickup_location VARCHAR(100) NOT NULL,
    status VARCHAR(20) NOT NULL,
    notes VARCHAR(400) DEFAULT NULL,
    created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
    PRIMARY KEY (id),
    CONSTRAINT uk_bookings_reference UNIQUE (booking_reference),
    CONSTRAINT fk_bookings_user FOREIGN KEY (user_id) REFERENCES users (id),
    CONSTRAINT fk_bookings_car FOREIGN KEY (car_id) REFERENCES cars (id),
    CONSTRAINT chk_bookings_status CHECK (status IN ('CONFIRMED', 'COMPLETED', 'CANCELLED')),
    INDEX idx_bookings_car_dates (car_id, start_date, end_date),
    INDEX idx_bookings_user (user_id),
    INDEX idx_bookings_status (status)
) ENGINE=InnoDB;
