-- table with restaurant name restaurant id capacity and indoor or outdoor
-- table customer with name email-unique phone-no-pk, 
-- customer can book their prefered resturant by mentioning the time and duration for which they will occypy that place
-- customer should also mention their party size while booking 
-- if the resturant is already completely booked the costomer bookins will be moved to waiting list 

CREATE TABLE resturant (
    restaurant_id int PRIMARY KEY,
    name VARCHAR(30),
    capacity int,
    type varchar(30)
);

CREATE table customer(
    customer_id int PRIMARY KEY,
    name varchar(30),
    email varchar(40) UNIQUE ,
    phone_no BIGINT UNIQUE 
);
-- table bookings :reservation(confirmed canceled or completed) phone-no restaurant_id booking_time duration, number_of_persons, type(indoor or outdoor) status(booked or available)

CREATE table bookings (
    booking_id int PRIMARY key, 
    customer_id int  REFERENCES customer.customer_id,
    party_size int,
    restaurant_id int REFERENCES resturant.resturant_id,
    booking_time time,
    duration time,
    reservation varchar(30)
);


CREATE table waiting_list(
    waiting_id int PRIMARY KEY,
    customer_id int REFERENCES customer.customer_id,
    phone_no BIGINT,
    w_list int,
    booking_id int REFERENCES bookings.booking_id,
    status varchar(35) ;

insert into resturant(restaurant_id, name, capacity, type)
values
(1, 'nmr', 100, 'indoor'),
(2, 'salt&pepper', 100, 'outdoor'),
(3, 'soofi', 200, 'indoor'),
(4, 'nehadi', 300, 'outdoor');

-- select * from resturant;
--  restaurant_id |    name     | capacity |  type   
-- ---------------+-------------+----------+---------
--              1 | nmr         |      100 | indoor
--              2 | salt&pepper |      100 | outdoor
--              3 | soofi       |      200 | indoor
--              4 | nehadi      |      300 | outdoor


insert into customer(customer_id, name, email, phone_no)
values
(1, 'vaisakh', 'example.com', 343343),
(2, 'ranjith', 'exm2.com', 234234),
(3, 'abhisake', 'exm3.com', 422343),
(4, 'beni', 'exm5.com', 456432);

--  customer_id |   name   |    email    | phone_no
-- -------------+----------+-------------+----------
--            1 | vaisakh  | example.com |   343343
--            2 | ranjith  | exm2.com    |   234234
--            3 | abhisake | exm3.com    |   422343
--            4 | beni     | exm5.com    |   456432
 

insert into bookings (booking_id, customer_id, party_size, resturant_id, booking_time, duration)