
--
-- Assumption 
--   users will be using indian phone numbers
--   Every Restuarant has both indoor and outdoor tables
--   Also added waiting to status for reservation that are added to waitlist


-- drop table Waitlist;
-- drop type waitlistStatus;
-- drop table Reservation;
-- drop type bookingLocation;
-- drop type reservationStatus;
-- drop table TableSetBooked;
-- drop table TableSet;
-- drop table Restaurant;
-- drop table Customer;

create table Restaurant(
  restaurant_id text primary key,
  name text not null,
  description text not null, 
  address text not null
);

create table TableSet(
  table_set_id text primary key,
  restaurant_id text not null,
  table_capacity int,
  count int,
  FOREIGN KEY(restaurant_id) REFERENCES Restaurant(restaurant_id) ON DELETE CASCADE,
  CHECK ( table_capacity > 0 ),
  CHECK ( count > 0 )
);

create table TableSetBooked(
  booked_table_set_id text primary key,
  table_set_id text not null,
  booked_table_count int, 
  FOREIGN KEY(table_set_id) REFERENCES TableSet(table_set_id) ON DELETE CASCADE,
  CHECK ( booked_table_count > 0 )
);

create table Customer(
  customer_id text primary key,
  name varchar(36) not null,
  email varchar(36) unique,
  phone varchar(10) not null
);

create type bookingLocation as ENUM('indoor', 'outdoor');

create type reservationStatus as ENUM('waiting', 'confirmed', 'cancelled', 'completed');

create table Reservation(
  reservation_id text primary key,
  customer_id text not null,
  restaurant_id text not null,
  party_size int not null,
  booking_date date not null,
  reservation_date date not null,
  revervation_time_start time not null,
  reservation_time_end time not null,
  no_of_tables_booked int not null,
  booked_location bookingLocation,
  reservation_status reservationStatus,
  table_set_booked text,
  FOREIGN KEY(table_set_booked) REFERENCES TableSet(table_set_id) on DELETE SET null,
  FOREIGN KEY(restaurant_id) REFERENCES Restaurant(restaurant_id) on DELETE CASCADE,
  FOREIGN KEY(customer_id) REFERENCES Customer(customer_id) on DELETE CASCADE,
  CHECK ( no_of_tables_booked > 0 ),
  CHECK ( party_size > 0 )
);

create type waitlistStatus as ENUM ('waiting', 'confirmed', 'expired');

create table Waitlist(
  waitlist_id text primary key,
  reservation_id text,
  waitlist_status waitlistStatus,
  FOREIGN KEY(reservation_id) REFERENCES Reservation(reservation_id) on DELETE CASCADE
);
