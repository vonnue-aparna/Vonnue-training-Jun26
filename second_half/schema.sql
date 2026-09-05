--Customer table has got the customer details.
-- Restaurant table has got the restaurant details stating where the location of the restautant along with the total seating capacity of the restaurant.
--Tables table has got the list of all tables in different restaurants and also stating if it is an indoor table or an outdoor table. A restaturant may have both outdoor and indoor tables.
--Reservation table contains the customer who had made the reservation for which table\tables and date, time and status of the booking.
--Waitlist has got the customer who has made the reservation for a restaurant details and it isnt available.
DROP TABLE CUSTOMER CASCADE;

DROP TABLE restaurant CASCADE;

DROP TABLE reservation CASCADE;

DROP TABLE tables CASCADE;

DROP TABLE waitlist CASCADE;

DROP SEQUENCE public._customer_customer_id_seq;

DROP SEQUENCE public._restaurant_restaurant_id;

DROP SEQUENCE public._reservation_reservation_id;

DROP SEQUENCE public._reservation_waitlist_id;

CREATE SEQUENCE public._customer_customer_id_seq START
WITH
    1 INCREMENT BY 1 NO MINVALUE NO MAXVALUE CACHE 1;

CREATE TABLE
    customer (
        customer_id INTEGER DEFAULT nextval ('public._customer_customer_id_seq') NOT NULL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        phone_number VARCHAR(10)
    );

CREATE SEQUENCE public._restaurant_restaurant_id START
WITH
    1 INCREMENT BY 1 NO MINVALUE NO MAXVALUE CACHE 1;

CREATE TABLE
    restaurant (
        restaurant_id INTEGER DEFAULT nextval ('public._restaurant_restaurant_id') NOT NULL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        total_capacity INTEGER CHECK (total_capacity > 0),
        address VARCHAR(255)
    );

CREATE TABLE
    tables (
        table_id INTEGER ARRAY NOT NULL PRIMARY KEY,
        restaurant_id INTEGER REFERENCES restaurant (restaurant_id) ON DELETE CASCADE,
        location VARCHAR(10) CHECK (location IN ('indoor', 'outdoor'))
    );

CREATE SEQUENCE public._reservation_reservation_id START
WITH
    1 INCREMENT BY 1 NO MINVALUE NO MAXVALUE CACHE 1;

CREATE TABLE
    reservation (
        reservation_id INTEGER DEFAULT nextval ('public._reservation_reservation_id') NOT NULL PRIMARY KEY,
        customer_id INTEGER REFERENCES customer (customer_id) on DELETE CASCADE NOT NULL,
        table_ids INTEGER ARRAY REFERENCES tables (table_id) on DELETE CASCADE NOT NULL,
        booking_date date NOT NULL,
        booking_from_time timestamp NOT NULL,
        booking_to_time timestamp NOT NULL,
        booking_status VARCHAR(20) CHECK (
            booking_status IN ('confirmed', 'cancelled', 'completed')
        ),
        party_size INTEGER CHECK (party_size > 0)
    );

CREATE SEQUENCE public._reservation_waitlist_id START
WITH
    1 INCREMENT BY 1 NO MINVALUE NO MAXVALUE CACHE 1;

CREATE TABLE
    waitlist (
        waitlist_id INTEGER DEFAULT nextval ('public._reservation_waitlist_id') NOT NULL PRIMARY KEY,
        customer_id INTEGER REFERENCES customer (customer_id) on DELETE CASCADE NOT NULL,
        restaurant_id INTEGER REFERENCES restaurant (restaurant_id) on DELETE CASCADE,
        booking_date date NOT NULL,
        booking_from_time timestamp NOT NULL,
        booking_to_time timestamp NOT NULL,
        booking_status VARCHAR(20) CHECK (
            booking_status IN ('waiting', 'confirmed', 'expired')
        ),
        party_size INTEGER CHECK (party_size > 0)
    );