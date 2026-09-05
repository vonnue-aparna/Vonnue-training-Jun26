-- Q1 List all customers whose first name starts with a given letter (e.g., 'A'),
-- ordered alphabetically.

select * from customer c
where c.first_name ILIKE 'A%'
ORDER BY c.first_name ASC;

-- Q2 List all films longer than 120 minutes, showing title and length, longest
-- first, top 10 only.

SELECT title
     , length
FROM  film
WHERE length > 120
ORDER BY length ASC
LIMIT 10;

-- Q3 List all distinct film ratings present in the database.

SELECT rating
FROM film
GROUP BY rating;

-- Q4 For every language in the language table, show the number of films
-- available in that language — including languages with zero films.
-- Order by film count descending.

select l.language_id,COUNT(f.title) as count
from language as l
LEFT JOIN film as f
ON f.language_id = l.language_id
GROUP BY l.language_id;


-- Q5 List every staff member's first name, last name, and store ID, ordered
-- by store ID.

select s.first_name
    ,  s.last_name
    ,  s.store_id
from staff as s
ORDER BY s.store_id asc;

-- Q6 For each customer, return the total number of rentals and the total
-- amount paid, ordered by total paid descending, top 10 only.

select c.customer_id ,SUM(p.amount) as total_payment,count(r.rental_id) as rental_count
from customer as c
JOIN payment as p
on c.customer_id = p.customer_id
JOIN rental as r
on r.customer_id = c.customer_id
GROUP BY c.customer_id
LIMIT 10;


-- Q7 List film categories with more than 60 films, showing category name
-- and film count, sorted by count descending.

select f.category_id
from film_category as f
join film 
on film.film_id = f.film_id
GROUP BY f.category_id
HAVING COUNT(*) > 60;

-- Q8 Find all customers who have never made a payment. Return customer ID,
-- first name, and last name.

select c.first_name,c.last_name,c.customer_id
from customer c
JOIN payment p
on c.customer_id = p.customer_id;

-- Q9 For each store, calculate total revenue generated specifically from
-- 'Comedy' category film rentals — attribute revenue to the store where the
-- rented item's inventory is held (i.e., via inventory.store_id), not the store
-- where the payment was processed. Show store id and total revenue,
-- sorted by revenue, highest to lowest.

select sum()

-- Q10 List customers who have rented more than 30 times AND spent more than
-- $150 in total, showing customer name, total rentals, and total amount
-- spent, ordered by total spent descending.

SELECT
     c.customer_id
    , c.first_name
    , COUNT(r.rental_id) as total
    , SUM(p.amount) as total_payment
FROM
    customer as c
    JOIN rental as r 
    ON c.customer_id = r.customer_id
    JOIN payment as p 
    ON r.rental_id = p.rental_id
GROUP BYq
    c.customer_id,
    c.first_name
HAVING COUNT(r.rental_id) > 30 AND SUM(p.amount) > 150
ORDER BY SUM(p.amount) DESC;
