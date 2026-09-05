-- assignment table is made to match the reservation and multiple tables for a single reservation.
-- The check end_time > start_time is made on the assumption that the date is same, which means it does not start on a day and end on another day.(no overnight reservations)

CREATE TABLE restaurant (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    no_of_tables INTEGER NOT NULL CHECK (no_of_tables > 0),
    address VARCHAR(30) NOT NULL
);

CREATE TABLE restaurant_table (
    id INTEGER PRIMARY KEY,
    restaurant_id INTEGER NOT NULL,
    seating_capacity INTEGER NOT NULL CHECK (seating_capacity > 0),
    location TEXT DEFAULT 'indoor' CHECK (
        location IN ('indoor', 'outdoor')
    ),
    FOREIGN KEY (restaurant_id) REFERENCES restaurant (id)
);

CREATE TABLE reservation (
    id INTEGER PRIMARY KEY,
    restaurant_id INTEGER NOT NULL,
    date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL CHECK (end_time > start_time),
    party_size INTEGER NOT NULL CHECK (party_size > 0),
    status TEXT DEFAULT 'confirmed' CHECK (
        status IN (
            'confirmed',
            'cancelled',
            'completed'
        )
    ),
    FOREIGN KEY (restaurant_id) REFERENCES restaurant (id)
);

CREATE TABLE assignment (
    id INTEGER PRIMARY KEY,
    reservation_id INTEGER NOT NULL,
    table_id INTEGER NOT NULL,
    FOREIGN KEY (reservation_id) REFERENCES reservation (id),
    FOREIGN KEY (table_id) REFERENCES restaurant_table (id)
);

CREATE TABLE waitlist (
    id INTEGER PRIMARY KEY,
    restaurant_id INTEGER NOT NULL,
    date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL CHECK (end_time > start_time),
    party_size INTEGER NOT NULL CHECK (party_size > 0),
    status TEXT NOT NULL CHECK (
        status IN (
            'waiting',
            'confirmed',
            'expired'
        )
    ),
    FOREIGN KEY (restaurant_id) REFERENCES restaurant (id)
);

CREATE TABLE customer (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    phone_number INTEGER,
    restaurant_id INTEGER,
    FOREIGN KEY (restaurant_id) REFERENCES restaurant (id)
);