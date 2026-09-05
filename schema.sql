-- Assumputaion
-- workflow for the project
-- first customer click on the restaurant
-- after that select the table of chosen size for reservation if status of some table is reserved then create a waiting list for customer with that restaurant 
-- else confirm the reservation
DROP Schema if exists restaurant CASCADE;

create Schema restaurant;

create table
    restaurant.restaurant (
        id int generated always as identity primary key,
        name varchar(20),
        email varchar(20) UNIQUE,
        phone_number varchar(20) UNIQUE,
        location varchar(30),
        opening_time timestamp,
        closing_time timestamp,
        rating int check (
            rating > 0
            and rating <= 5
        )
    );

create table
    restaurant.table (
        id int generated always as identity primary key,
        seating_capacity int check (seating_capacity > 0),
        location varchar(10) check (location in ('indoor', 'outdoor')),
        restaurant_id int,
        status varchar(20) check (status in ('reserved', 'not_reserved')) DEFAULT('not_reserved'),
        FOREIGN key (restaurant_id) REFERENCES restaurant.restaurant (id) ON DELETE CASCADE -- if no restaurant then we should not need to store tables of that resturant
    );

create table
    restaurant.customer (
        id int generated always as identity primary key,
        name varchar(30),
        email varchar(30) UNIQUE,
        phone_number varchar(10) UNIQUE
    );

create table
    restaurant.reservation (
        id int generated always as identity primary key,
        customer_id int,
        date_of_reservation date check (date_of_reservation >= CURRENT_DATE),
        time_to_reserved timestamp check (time_to_reserved > CURRENT_TIMESTAMP),
        party_size int check (party_size > 0),
        restaurant_id int,
        table_id INT[] NOT NULL,
        status varchar(20) check (status in ('confirmed', 'cancelled', 'completed')) DEFAULT('confirmed'),
        FOREIGN key (restaurant_id) REFERENCES restaurant.restaurant (id) ON DELETE RESTRICT, -- if there is reservation request then restaurant cannot be delete 
        FOREIGN key (customer_id) REFERENCES restaurant.customer (id) ON DELETE RESTRICT  -- if there is reservation request then customer cannot be delete
    );


create table
    restaurant.waitingList (
        id int generated always as identity primary key,
        reservation_id int,
        restaurant_id int,
        status varchar(20) check (status in ('waiting', 'confirmed', 'expired')) DEFAULT('waiting'),
        FOREIGN KEY (restaurant_id) REFERENCES restaurant.restaurant (id) ON DELETE RESTRICT, -- if there is waiting request then restaurent cannot be delete
        FOREIGN KEY (reservation_id) REFERENCES restaurant.reservation (id) ON DELETE CASCADE --if reservation request is cancelled then waiting list can be deleted
    );