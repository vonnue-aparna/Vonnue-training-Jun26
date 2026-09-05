drop table if exists Restaurents cascade;

drop table if exists Booked_Table cascade;

drop table if exists Reservation cascade;

drop table if exists WaitingList cascade;

drop table if exists customer cascade;

drop table if exists requiredTables;

create table
    customer (
        customer_id INTEGER generated always as identity primary key,
        name varchar(20),
        email varchar(20) unique not null,
        phone INTEGER,
        party_size INTEGER not null
    );

create table
    Restaurents (
        restaurents_id INTEGER generated always as identity primary key,
        name varchar(50) not null,
        location varchar(50) not null
    );

create table
    Booked_Table (
        table_id INTEGER generated always as identity primary key,
        restaurents_id INTEGER references Restaurents (restaurents_id),
        seating_capacity INTEGER not null
    );

create table
    Reservation (
        reservation_id INTEGER generated always as identity primary key,
        customer_id INTEGER references customer (customer_id),
        restaurents_id INTEGER references Restaurents (restaurents_id),
        ---store the array of table id 
        -- table_id INTEGER references requiredTables(id)
        table_id INTEGER references Booked_Table (table_id),
        reservation_status varchar(20) not null check (
            reservation_status in ('confirmed', 'cancelled', 'completed')
        ),
        reservation_date varchar(20) not null,
        reservation_time varchar(20) not null,
        party_size INTEGER not null references customer(party_size)
    );

create table
    WaitingList (
        waiting_id INTEGER generated always as identity primary key,
        customer_id INTEGER references customer (customer_id),
        restaurents_id INTEGER references Restaurents (restaurents_id),
        table_id INTEGER references Booked_Table (table_id),
        party_size INTEGER not null,
        date varchar(20) not null,
        time varchar(20) not null,
        status varchar(20) not null check (status IN ('waiting', 'confirmed', 'expired'))
    );

-- create table requiredTables(
--     id INTEGER generated always as identity primary key,
--     tables_ids  INTEGER[] check(tables_ids.id references Booked_Table(table_id))
-- )