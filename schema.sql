--  Phone number is stored as string in the table
-- there are tables_list table in which tables and their location and category is there with restaurant foreign id (so the tables available for each restaurant can be accessed from this table)
-- reserved_table store reservation_id and corresponding table_id, because each reservation can have more than one table this Table become neccessary.
-- one table can be in reserved_table once (more than one reservation can't be made on single table)
-- if a reservation or table gets deleted the entry corresponding to it in reserved_tables also get deleted 
-- if a customer gets deleted customer related reservations are deleted.(both reservation and the ones in waitlist)
-- if a restaurant gets deletes corresponding reservations are not deleted (It may be needed to infrom customers of closing of that restaurant)
-- if a restaurant gets deleted corresponding tables also get deleted from the tables_list table


BEGIN;

-- DROP TABLE customer,reservation,reserved_tables,restaurant,table_category,tables_list,waitlist;

-- customer
CREATE TABLE customer(
    customer_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    email VARCHAR(30) UNIQUE NOT NULL,
    phone_number VARCHAR(10) NOT NULL,
    name VARCHAR(30) NOT NULL);


--  restaurant
--  tables list of each restaurant can be found with the foreign key in tables_list
CREATE TABLE restaurant(
    restaurant_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(30) NOT NULL);

--  table_category
CREATE TABLE table_category(
    category_id INT GENERATED ALWAYS  AS IDENTITY PRIMARY KEY,
    capacity INT NOT NULL CHECK (capacity>0));

--  tables_list
CREATE TABLE tables_list(
    tables_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    location VARCHAR(10) NOT NULL
    CHECK (location = 'indoor' or location ='outdoor'),
    category_id INT,restaurant_id INT,
    FOREIGN KEY (category_id) REFERENCES table_category(category_id),
    FOREIGN KEY(restaurant_id) REFERENCES restaurant(restaurant_id) ON DELETE CASCADE);

-- reservation
-- the tables reserved for a specific reservation_id can be found in reserved_tables table using foreign key
CREATE TABLE reservation(
    reservation_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    customer_id INT,
    restaurant_id INT,
    party_size INT NOT NULL CHECK(party_size>0),
    reservation_date DATE NOT NULL,
    reservation_time TIMESTAMPTZ NOT NULL,
    status VARCHAR(10) NOT NULL
    CHECK(status IN ('confirmed' , 'cancelled','completed')),
    FOREIGN KEY(customer_id) REFERENCES customer(customer_id) ON DELETE CASCADE,
    FOREIGN KEY(restaurant_id) REFERENCES restaurant(restaurant_id)
   );

-- reserved_tables
CREATE TABLE reserved_tables(
    id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    reservation_id INT,
    tables_id INT UNIQUE,
    FOREIGN KEY(reservation_id) REFERENCES reservation(reservation_id) ON DELETE CASCADE,
    FOREIGN KEY(tables_id) REFERENCES tables_list(tables_id) ON DELETE CASCADE) ;


-- waitlist
CREATE TABLE waitlist(
    waitlist_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    customer_id INT,
    restaurant_id INT,
    party_size  INT NOT NULL CHECK(party_size>0),
    reservation_date DATE NOT NULL,
    reservation_time TIMESTAMPTZ NOT NULL,
    status VARCHAR(10) NOT NULL
    CHECK(status IN ('waiting' , 'confirmed','expired')),
    FOREIGN KEY(customer_id) REFERENCES customer(customer_id) ON DELETE CASCADE,
    FOREIGN KEY(restaurant_id) REFERENCES restaurant(restaurant_id));

-- seed data

-- INSERT INTO customer(name,email,phone_number) values('name','email','1000000');

-- INSERT INTO table_category(capacity) values(10),(11);

-- INSERT INTO  restaurant(name) values('restaurant 1');

-- INSERT INTO tables_list(location,category_id,restaurant_id) values('indoor',1,1),('indoor',1,1),('outdoor',1,1);

-- INSERT INTO reservation(customer_id,restaurant_id,party_size,reservation_date,reservation_time,status) values(1,1,10,now(),now(),'confirmed');

-- INSERT INTO waitlist(customer_id,restaurant_id,party_size,reservation_date,reservation_time,status) values(1,1,10,now(),now(),'expired');

-- INSERT INTO reserved_tables(reservation_id,tables_id) values(1,1), (1,2);




COMMIT;


