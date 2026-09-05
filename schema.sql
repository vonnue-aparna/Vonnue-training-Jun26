-- Customer can select tables when reserving but for waiting list they can't select specific tables but can select specific restaurants ' a customer can join a waitlist for that restaurant, date, time, and party size'
-- No customer can have more than one waiting list entry for same date and time
-- No customer can have more than one reservation at the same date and time

create table Customer(
    email varchar primary key,
    name varchar,
    phone varchar
);

create table Restaurant(
    id integer primary key,
    name varchar
);

create table DinningTable(
    id integer primary key,
    restaurant_id integer references Restaurant(id),

    seating_capacity integer check(seating_capacity >= 1) not null,
    location varchar check(location in ('indoor', 'outdoor')) not null default 'indoor'
);

create table Reservation(
    id integer primary key,
    reserved_customer_email varchar references Customer(email),

    party_size integer check(party_size >= 1) not null,
    selected_date date not null,
    selected_time time not null,
    status varchar check(status in ('confirmed', 'cancelled', 'completed')) not null default 'confirmed',

    unique(reserved_customer_email, selected_date, selected_time)
);
create table ReservedTable(
    reservation_id integer references Reservation(id),
    dinning_table_id integer references DinningTable(id),

    primary key(reservation_id, dinning_table_id)
);

create table WaitingList(
    id integer primary key,
    waiting_cutomer_id varchar references Customer(email),
    waiting_for_restaurant_id integer references Restaurant(id),

    selected_date date not null,
    selected_time time not null,
    party_size integer check(party_size >= 1) not null,
    status varchar check(status in ('waiting', 'confirmed', 'expired')) not null default 'waiting',

    unique(waiting_cutomer_id, selected_date, selected_time)
);