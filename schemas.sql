-- customers  - customer_id , name , email, phone_number , location
-- restaurants - id , name , location , seating_capacity
-- reservations - id , customer_id , restaurant_id, date, tables_required , status , date , from_time, to_time , booked_at
-- waitlist - id, customer_id, restaurant_id, date, from_time, to_time, partySize , time , status 
-- table - id , restaurant_id
-- Assuming each table has capacity of 4


DROP TABLE IF EXISTS Reservations;

DROP TABLE IF EXISTS Tables;

DROP TABLE IF EXISTS Waitlist;

DROP TABLE IF EXISTS Restaurants;

DROP TABLE IF EXISTS Customers;

CREATE TABLE
    Customers (
        customer_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        first_name varchar(20) NOT NULL,
        last_name varchar(20) NOT NULL,
        email varchar(35) UNIQUE NOT NULL,
        phone_number varchar(10) NOT NULL,
        location varchar(30)
    );

CREATE TABLE
    Restaurants (
        restaurant_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        restaurant_name varchar(50) NOT NULL,
        location varchar(12) NOT NULL CHECK (location IN ('indoor', 'outdoor')),
        seating_capacity INT NOT NULL CHECK (seating_capacity > 0),
        available_capacity INT NOT NULL CHECK (available_capacity >= 0),
        address varchar(100)
    );

CREATE TABLE
    Tables (
        table_id INTEGER ARRAY PRIMARY KEY,
        restaurant_id INT REFERENCES Restaurants (restaurant_id) ON DELETE CASCADE
    );

CREATE TABLE
    Reservations (
        reservation_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        customer_id INT REFERENCES Customers (customer_id) ON DELETE CASCADE,
        restaurant_id INT REFERENCES Restaurants (restaurant_id) ON DELETE CASCADE,
        no_of_tables INT DEFAULT 1 CHECK (no_of_tables > 0),
        table_numbers INTEGER ARRAY NOT NULL REFERENCES Tables (table_id) ON DELETE SET NULL,
        partySize INT NOT NULL CHECK (partySize > 0),
        date Date NOT NULL,
        from_time Time NOT NULL,
        to_time Time NOT NULL,
        status varchar(12) NOT NULL CHECK (status IN ('confirmed', 'cancelled', 'completed')),
        booked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

CREATE TABLE
    Waitlist (
        waitlist_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        customer_id INT REFERENCES Customers (customer_id) ON DELETE CASCADE,
        restaurant_id INT REFERENCES Restaurants (restaurant_id) ON DELETE CASCADE,
        date Date NOT NULL,
        from_time Time NOT NULL,
        to_time Time NOT NULL,
        partySize INT NOT NULL,
        status varchar(12) DEFAULT 'waiting' CHECK (status IN ('waiting', 'confirmed', 'cancelled'))
    );