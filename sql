
CREATE DATABASE community_hall;

USE community_hall;

-- Hall details table
CREATE TABLE halls (
    hall_id INT AUTO_INCREMENT PRIMARY KEY,
    hall_name VARCHAR(100) NOT NULL,
    capacity INT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    facilities VARCHAR(255)
);

-- Customer details table
CREATE TABLE customers (
    customer_id INT AUTO_INCREMENT PRIMARY KEY,
    customer_name VARCHAR(100) NOT NULL,
    phone VARCHAR(10) NOT NULL
);

-- Booking details table
CREATE TABLE bookings (
    booking_id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT NOT NULL,
    hall_id INT NOT NULL,
    event_type VARCHAR(100) NOT NULL,
    booking_date DATE NOT NULL,
    time_slot VARCHAR(30) NOT NULL,

    FOREIGN KEY (customer_id)
        REFERENCES customers(customer_id),

    FOREIGN KEY (hall_id)
        REFERENCES halls(hall_id),

    UNIQUE KEY unique_hall_booking
        (hall_id, booking_date, time_slot)
);

-- Insert sample halls
INSERT INTO halls
(hall_name, capacity, price, facilities)
VALUES
('Grand Celebration Hall', 500, 25000, 'AC, Parking, Stage'),
('Royal Community Hall', 300, 18000, 'AC, Dining, Sound System'),
('Classic Mini Hall', 150, 10000, 'Parking, Seating, Lighting');
