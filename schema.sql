-- assumptions 
-- restaurants may have both indoor and outdoor tables
-- each tables in restaurant_table belongs to  exactly one restaurant ,a  restaurant may have many tables
-- total seats and filled seats of the tables may vary from restaurant to restaurant and a  restaurants may have tables with different capacity
-- each waitinglist entry  belongs to one restaurant and one customer, customers may  be in many waitiling list entries for different time
-- customers can book multiple tables at a time  , but one reservation_id  belongs to exactly one booking 
-- bookings can be free of cost some times (amount >=0s)
-- payment can have status failed, completed, pending , refunded

CREATE TABLE address(
    id INT primary key NOT NULL,
    city VARCHAR(30) NOT NULL,
    country VARCHAR(30) NOT NULL
);
CREATE TABLE customer (
    id INT primary key,
    name VARCHAR(30)  NOT NULL,
    email VARCHAR(30) UNIQUE,
    phone VARCHAR(30) NOT NULL,
    address_id INT references address(id),
    createdAt DATE default(now())
);

CREATE TABLE users (
    id INT primary key,
    name VARCHAR(40) NOT NULL,
    role VARCHAR(10) NOT NULL DEFAULT('owner'),
    email VARCHAR(30) UNIQUE,
    phone VARCHAR(30) NOT NULL,
    address_id INT references address(id),
    createdAt DATE default(now()),

    CHECK(role IN ('owner', 'admin','staff'))
);


CREATE TABLE category(
    category_id INT primary key,
    category_name varchar(30)
);

CREATE TABLE restaurant (
    restaurant_id INT primary key,
    name VARCHAR(50) NOT NULL,
    owner_id INT references users(id),
    food_type VARCHAR(40) default('both'),
    address_id INT references address(id),
    category_id INT references category(category_id),
    rating INT default(0),
    established_in DATE NOT NULL default(now()),

    restaurant_status varchar(20) default('open'),

    CHECK(restaurant_status IN ('open', 'closed')),
    CHECK(food_type IN ('both', 'nonveg', 'veg')),
    CHECK(rating < 5 AND rating >=0)
    
);
CREATE TABLE staffs (
    id INT primary key,
    restaurant_id INT references restaurant(restaurant_id) ,
    user_id INT references  users(id)
);

-- each entry belongs to a customers request
CREATE TABLE waiting_list(
    id INT primary key,
    restaurant_id  INT references restaurant(restaurant_id),
    customer_id INT references customer(id),
    required_date DATE NOT NULL,
    required_time TIME NOT NULL,
    party_size INT NOT NULl,
    status VARCHAR(30) NOT NULl,

    createdAt DATE default(now()),
    updatedAt DATE,

    CHECK(status IN ('waiting','confirmed','expired')),
    CHECK(updatedAt > createdAt),
    CHECK(party_size > 0)

);

-- table may be available or maintenance
CREATE TABLE restaurant_table(
    table_id INT primary key,
    restaurant_id INT references restaurant(restaurant_id),
    location VARCHAR NOT NULL,
    total_seats INT NOT NULL ,
    filled_seats INT NOT NULL ,
    table_status VARCHAR(50) default('available'),

    CHECK(location IN ('indoor', 'outdoor')),
    CHECK(filled_seats >= 0),
    CHECK (filled_seats <= total_seats),
    CHECK(table_status IN ('available', 'maintenance','reserved'))
    
);


-- each bookings can reserve multiple tables
CREATE TABLE booking(
    booking_id INT primary key,
    restaurant_id INT references restaurant(restaurant_id),
    customer_id INT references customer(id),
    total_seats INT NOT NULL,
    booking_status varchar(30) NOT NULL default('payment_pending'),
    bookedAt DATE default(now()),
    reserved_date DATE NOT NULL,
    reserved_time TIME NOT NULL,

    CHECK( total_seats > 0),
    CHECK(booking_status IN ('payment_pending','booked','cancelled'))
);



-- one or more reservation entry can belong to exactly one booking

CREATE TABLE reservation(
    id INT primary key,
    table_id INT references restaurant_table(table_id),
    booking_id INT references booking(booking_id),
    status VARCHAR NOT NULL,
    party_size INT NOT NULL,
    date DATE  NOT NULL,

    createdAt DATE NOT NULL  DEFAULT(now()),
    updatedAt DATE ,
    

    CHECK(party_size >0),
    CHECK(status IN ('confirmed','cancelled','completed'))

);

-- each payment belongs to a booking
create TABLE payment(
    payment_id INT primary key,
    booking_id INT references booking(booking_id),
    amount INT NOT NULL,
    status  VARCHAR(30),

    createdAt DATE NOT NULL DEFAULT(now()),
    updatedAt DATE ,

    CHECK(status IN ('failed','completed','refunded','pending')),
    CHECK(amount >=0)

);