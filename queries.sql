-- List all customers whose first name starts with a given letter (e.g., 'A'),
-- ordered alphabetically.
select
    *
from
    customer
where
    first_name LIKE 'A%'
order by
    first_name;

-- List all films longer than 120 minutes, showing title and length, longest
-- first, top 10 only.
select
    title,
    length
from
    film
where
    length > 120
order by
    length desc
limit
    10;

-- List all distinct film ratings present in the database.
select DISTINCT
    rating
FROM
    FILM;

-- For every language in the language table, show the number of films
-- available in that language — including languages with zero films.
-- Order by film count descending.
select
    language.language_id,
    count(film_id) as film_total
from
    language
    LEFT JOIN film On language.language_id = film.language_id
group by
    language.language_id
order by
    language.language_id desc;

-- List every staff member's first name, last name, and store ID, ordered
-- by store ID.
select
    first_name,
    last_name,
    store_id
from
    staff
order by
    store_id;

-- 6. For each customer, return the total number of rentals and the total
-- amount paid, ordered by total paid descending, top 10 only.
select
    count(rental.rental_id) as total_rental,
    sum(payment.amount) as total_paid
from
    customer
    join rental on customer.customer_id = rental.customer_id
    join payment on customer.customer_id = payment.customer_id
group by
    customer.customer_id
order by
    total_paid desc
limit
    10;

-- 7. List film categories with more than 60 films, showing category name
-- and film count, sorted by count descending.
select
    category.name,
    count(film.film_id) as film_count
from
    category
    join film_category on category.category_id = film_category.category_id
    join film on film_category.film_id = film.film_id
group by
    category.category_id
having
    count(film.film_id) > 60
order by
    count(film.film_id) desc;

-- 8 .Find all customers who have never made a payment. Return customer ID,
-- first name, and last name.
select
    customer.customer_id,
    customer.first_name,
    customer.last_name
from
    customer
    left join payment on customer.customer_id = payment.customer_id
where
    payment_id is null;

--10. List customers who have rented more than 30 times AND spent more than
-- $150 in total, showing customer name, total rentals, and total amount
-- spent, ordered by total spent descending.
select
    customer.*
from
    customer
    join rental on customer.customer_id = rental.customer_id
    join payment on customer.customer_id = payment.customer_id
group by
    customer.customer_id
having
    count(rental.rental_id) > 30
    and sum(payment.amount) > 150
order by
    sum(payment.amount) desc;