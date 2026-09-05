--restaurants
    --restaurant_id [pri]
    --restaurant_name

--restaurant1
    --seating_id [pri]
    --restaurant_id [foreign]
    --seating
    --location [indoor,outdoor]

--reservation
    --reservation_id [pri]
    --restaurant_id [foreign]
    --customer_id [foreign]
    --party_size
    --table_id array[] table_id is taken as array input so that multiple tables could be added assumed that ther could be a internal ref to dinner_table table
    --date
    --time
    --status [confirmed, cancelled, completed]

--waintingList
    --waitingList_id [pri]
    --restaurant_id [foreign]
    --customer_id [foreign]
    --table_id array[] same as the reservetion table array, any conflicts should be managed by code logic
    --party_size
    --date
    --time
    --status [waiting, confirmed, expired]

--customer
    --customer_id [pri]
    --customer_name
    --customer_email [unique]
    --customer_phone

--dinner_table
    --table_id [pri]
    --restaurant_id [foreign]
    --capacity

CREATE TABLE restaurants(
      restaurant_id     VARCHAR(200) PRIMARY KEY
    , restaurant_name   VARCHAR(200) 
);


CREATE TABLE customer(
      customer_id    VARCHAR(200) PRIMARY KEY
    , customer_name  VARCHAR(200)
    , customer_email VARCHAR(200) UNIQUE
    , customer_phone VARCHAR(20)
);

CREATE TABLE dinner_table(
      table_id      INT          PRIMARY KEY
    , restaurant_id VARCHAR(200) NOT NULL REFERENCES restaurants(restaurant_id)
    , capacity      INT          NOT NULL
);

CREATE TABLE restaurant1(
      seating_id        VARCHAR(200) PRIMARY KEY
    , restaurant_id     VARCHAR(200) NOT NULL REFERENCES restaurants(restaurant_id)
    , seating           INT
    , location          VARCHAR(20)  CHECK(location in('indoor','outdoor'))
);

CREATE TABLE waitingList(
      waitingList_id    VARCHAR(200) PRIMARY KEY
    , restaurant_id     VARCHAR(200) NOT NULL REFERENCES restaurants(restaurant_id)
    , customer_id       VARCHAR(200) NOT NULL REFERENCES customer(customer_id) ON DELETE CASCADE
    , party_size        INT          CHECK(party_size > 0)
    , table_id          INT          ARRAY
    , date              DATE         NOT NULL
    , time              TIMESTAMP    NOT NULL
    , status            VARCHAR(20)  CHECK(status in('waiting', 'confirmed', 'expired'))
);

CREATE TABLE reservation(
      reservation_id    VARCHAR(200) PRIMARY KEY
    , restaurant_id     VARCHAR(200)
    , customer_id       VARCHAR(200) NOT NULL REFERENCES customer(customer_id) ON DELETE CASCADE
    , party_size        INT          CHECK(party_size > 0)
    , table_id          INT          ARRAY
    , date              DATE         NOT NULL
    , time              TIMESTAMP    NOT NULL
    , status            VARCHAR(20)  CHECK(status in('confirmed', 'cancelled', 'completed'))
);

INSERT INTO restaurants
VALUES
      ('B2','resturant1')
    , ('A1','test')
;

INSERT INTO customer
VALUES
      ('customer1','name','someone@email.com','+15 5468786')
    , ('customer2','random','test@email.com','+16 5456813')
;

INSERT INTO dinner_table
VALUES
      (1,'B2',5)
    , (2,'B2',15)
;

INSERT INTO restaurant1
VALUES
      ('seat1','B2',5,'outdoor')
    , ('seat2','B2',15,'indoor')
;

INSERT INTO reservation
VALUES
    ('res2','B2','customer1',15,ARRAY[1,2],now(),now(),'confirmed')
;

INSERT INTO waitingList
VALUES
    ('wait2','B2','customer2',now(),now(),'waiting',10)
;