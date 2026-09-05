---In user table the stakeholders are manager and customer managers can register the restaurant  in the platform and the customers can book the restaurant
----User table-----------
DROP TABLE  IF EXISTS users CASCADE;
CREATE Table users(
    id SERIAL PRIMARY KEY,
    name VARCHAR(20) NOT NULL,
    email VARCHAR(20) UNIQUE,
    password VARCHAR(20) NOT NULL,
    phone VARCHAR(12),
    role VARCHAR(20) DEFAULT('customer') check(role in ('admin','manager','customer'))
);

-------Restaurant table---------
DROP TABLE  IF EXISTS restaurant CASCADE;
CREATE table restaurant(
    restaurant_id SERIAL  PRIMARY KEY,
    tableNumbers INT NOT NULL CHECK (tableNumbers>0),
    seatingCapacity INT NOT NULL  CHECK (seatingCapacity>0),
    address VARCHAR(30) NOT NULL,
    openTime VARCHAR(20) NOT NULL,
    closingTime VARCHAR(20) NOT NULL,
    location VARCHAR(20) CHECK(location in ('indoor','outdoor')),
    manager INT NOT NULL REFERENCES users(id) ON DELETE CASCADE
);


-------Reservation table--------
DROP TABLE IF EXISTS reservation CASCADE;
CREATE table reservation(
    reservation_id SERIAL PRIMARY KEY,
    customer_id INT NOT NULL REFERENCES users(id)  ON DELETE CASCADE,
    restaurant_id INT NOT NULL REFERENCES restaurant(restaurant_id) ON DELETE CASCADE,
    tableNumber INT DEFAULT(1) check(tableNumber>0),
    date DATE NOT NULL,
    time VARCHAR(10) NOT NULL,
    partySize INT NOT NULL CHECK(partySize>0),
    reservationStatus VARCHAR(20) DEFAULT('confirmed') CHECK(reservationStatus in ('cancelled','completed','confirmed') )
);

---------- Waitinglist table---------

DROP TABLE IF EXISTS waitinglist CASCADE;
CREATE table waitinglist(
    waitlist_id SERIAL PRIMARY KEY,
    customer_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    restaurant_id INT NOT NULL REFERENCES restaurant(restaurant_id) ON DELETE CASCADE,
    tableNumber INT DEFAULT(1) check(tableNumber>0),
    partySize INT NOT NULL check(partySize>0),
    date DATE NOT NULL,
    time VARCHAR(10),
    currentStatus VARCHAR(20) DEFAULT('waiting') CHECK(currentStatus IN ('waiting, confirmed, expired'))   
);



INSERT INTO users (name,email,phone,password) VALUES
('Amal','amal@gmail.com','8787878787','Amal@123'),
('Rohan','rohan@gmail.com','76577589','Rohan@123');

INSERT INTO users (name,email,phone,role,password) VALUES
('Abhishek','abi@gmail.com','8787878787','manager','Abhishesk@123');

INSERT INTO restaurant (tableNumbers,seatingCapacity,address,openTime,closingTime,location,manager) VALUES
(20,100,'Kannur','9:00 AM','4:00 PM','indoor',3);

INSERT INTO reservation(customer_id,restaurant_id,tableNumber,date,time,partySize,reservationStatus) VALUES
(2,1,2,'2026-10-14','10:20 AM',10,'confirmed');

select * from users;
select * from restaurant;
select * from reservation;