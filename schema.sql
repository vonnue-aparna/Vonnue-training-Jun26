-- customers will make a reservation for a restaurant with restaurant_id for a specific date, time and party_size. 
-- Before reservation we will left join all_table, reserved_table and reservations table in order  and check all the unreserved tables in all_table for the given restaurant_id at given date and time usinf reservation_id foreign key in reserved_tables. 
-- We will check if the total capacity of unreserved tables for the specific restaurant_id and same location is enough for the party_size, if yes we will allot the tables for reservations and add records to reservation and reserved_table 

-- SELECT all_table.restaurant_id,all_table.location,SUM(capacity) as total_capacity_left FROM all_table LEFT JOIN reserved_table USING(table_id) LEFT JOIN reservations USING(reservation_id) WHERE all_table.restaurant_id='ENTER THE SPECIFIC RESTAURANT_ID ex: 2' AND (reservations.reservation_id IS NULL OR reservations.reservation_date !='ENTER SPECIFIC DATE' OR reservations.reservation_time !='ENTER TIME' ) GROUP BY all_table.location,all_table.restaurant_id;


-- If there is no available table or enough capacity we will add the record to waitlist for that restaurant_id, date, time, and party size.
-- Once reservation status =completed or cancelled we will remove the table with the reservation_id from reserved_table and then check if any one in the waiting_list can be reserved tables ordered by watiing list id

-- SELECT wait_list_id FROM wait_list INNER JOIN (SELECT all_table.restaurant_id,all_table.location,all_table.table_id,all_table.capacity  FROM all_table LEFT JOIN reserved_table USING(table_id) LEFT JOIN reservations USING(reservation_id) WHERE all_table.restaurant_id=3 AND (reservations.reservation_id IS NULL OR reservations.reservation_date !='2026-09-05' OR reservations.reservation_time !='11:54:18.023546')) USING(restaurant_id) GROUP BY wait_list_id HAVING SUM(capacity)>=wait_list.party_size ;

BEGIN;

DROP TABLE IF EXISTS customers,restaurants,all_table,reservations,reserved_table,wait_list;
-- Customer table
CREATE TABLE CUSTOMERS(customer_id INT GENERATED  ALWAYS AS IDENTITY PRIMARY KEY, name VARCHAR(30),email VARCHAR(30) UNIQUE, phone_no VARCHAR(10));

-- Restaurants-table
CREATE TABLE RESTAURANTS(restaurant_id INT GENERATED  ALWAYS AS IDENTITY PRIMARY KEY, name VARCHAR(30));


-- all tables

CREATE TABLE ALL_TABLE(table_id INT GENERATED  ALWAYS AS IDENTITY PRIMARY KEY, capacity INT CHECK (capacity >0),restaurant_id INT , FOREIGN KEY(restaurant_id) REFERENCES restaurants(restaurant_id) ON DELETE CASCADE,location VARCHAR(10) CHECK (location IN('indoor','outdoor')));


-- Reservations

CREATE TABLE RESERVATIONS(reservation_id INT GENERATED  ALWAYS AS IDENTITY PRIMARY KEY,customer_id INT, FOREIGN KEY(customer_id) REFERENCES customers(customer_id) ON DELETE CASCADE,restaurant_id INT, FOREIGN KEY(restaurant_id) REFERENCES restaurants(restaurant_id) ON DELETE CASCADE,party_size INT NOT NULL CHECK (party_size >0), reservation_date DATE NOT NULL,reservation_time TIME NOT NULL,status VARCHAR(10) CHECK (status IN('confirmed','cancelled','completed')));

--Reserved Table
CREATE TABLE reserved_table(table_id INT,FOREIGN KEY(table_id) REFERENCES all_table(table_id) ON DELETE CASCADE,reservation_id INT , FOREIGN KEY(reservation_id) REFERENCES reservations(reservation_id) ON DELETE CASCADE);


-- Wait List

CREATE TABLE wait_list(wait_list_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,restaurant_id INT , FOREIGN KEY(restaurant_id) REFERENCES restaurants(restaurant_id) ON DELETE CASCADE,party_size INT NOT NULL CHECK (party_size >0),reservation_date DATE NOT NULL,reservation_time TIME NOT NULL,status VARCHAR(10) CHECK (status IN('waiting','expired','confirmed')));

-- INSERT INTO CUSTOMERS(name,email,phone_no) VALUES ('max','max@gmail.com','1234567890'), ('cust-2','cust2@gmail.com','1234567890'), ('cust-3','cust3@gmail.com','1234567890') RETURNING *;
-- INSERT INTO restaurants(name) VALUES ('restaurant-1'),('restaurant-3'),('restaurant-3') RETURNING *; 
-- INSERT INTO all_table(capacity,restaurant_id,location) VALUES(10,1,'indoor'),(10,1,'indoor'),(5,1,'indoor'),(7,1,'indoor'),(10,1,'outdoor'),(10,1,'outdoor'),(7,1,'outdoor'),(10,2,'outdoor'),(10,2,'outdoor'),(5,2,'outdoor'),(6,2,'indoor'),(6,2,'indoor'),(6,3,'outdoor'),(6,3,'outdoor'),(10,3,'outdoor') RETURNING *;

-- INSERT INTO reservations(customer_id,restaurant_id,party_size,reservation_date,reservation_time,status) VALUES(1,3,6,'2026-09-05','11:54:18.023546','confirmed'),(1,3,10,'2026-09-05','11:54:18.023546','confirmed')RETURNING *;

-- INSERT INTO reserved_table(table_id,reservation_id) VALUES(14,1),(15,1)RETURNING *;

-- SELECT all_table.restaurant_id,all_table.location,SUM(capacity) as total_capacity_left FROM all_table LEFT JOIN reserved_table USING(table_id) LEFT JOIN reservations USING(reservation_id) WHERE all_table.restaurant_id=3 AND (reservations.reservation_id IS NULL OR reservations.reservation_date !='2026-09-05' OR reservations.reservation_time !='11:54:18.023546') GROUP BY all_table.location,all_table.restaurant_id ;




-- INSERT INTO wait_list(restaurant_id,party_size,reservation_date,reservation_time,status) VALUES(3,6,'2026-09-05','11:54:18.023546','waiting') RETURNING *;

-- -- check if theres available seat in waiting list
-- SELECT wait_list_id FROM wait_list INNER JOIN (SELECT all_table.restaurant_id,all_table.location,all_table.table_id,all_table.capacity  FROM all_table LEFT JOIN reserved_table USING(table_id) LEFT JOIN reservations USING(reservation_id) WHERE all_table.restaurant_id=3 AND (reservations.reservation_id IS NULL OR reservations.reservation_date !='2026-09-05' OR reservations.reservation_time !='11:54:18.023546')) USING(restaurant_id) GROUP BY wait_list_id HAVING SUM(capacity)>=wait_list.party_size ORDER BY wait_list_id ;



COMMIT;