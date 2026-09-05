--Q1  List all customers whose first name starts with a given letter (e.g., 'A'),ordered alphabetically.
SELECT
    first_name
FROM
    customer
WHERE
    first_name ILIKE 'A%'
ORDER BY
    first_name;

-- Q2 List all films longer than 120 minutes, showing title and length, longest first, top 10 only.
SELECT
    title,
    length
FROM
    film
WHERE
    length > 120
ORDER BY
    length DESC
LIMIT
    10;

--- Q3 List all distinct film ratings present in the database.
SELECT DISTINCT
    (rating)
FROM
    film;

-- Q4 For every language in the language table, show the number of films available in that language — including languages with zero films.Order by film count descending.
SELECT
    l.name,
    count(f.language_id) as no_of_films
FROM
    language l
    LEFT JOIN film f ON (f.language_id = l.language_id)
GROUP BY
    l.name
ORDER BY
    count(f.language_id) DESC;

-- Q5 List every staff member's first name, last name, and store ID, ordered by store ID.
SELECT
    first_name,
    last_name,
    store_id
FROM
    staff
ORDER BY
    store_id;

-- Q6 For each customer, return the total number of rentals and the total amount paid, ordered by total paid descending, top 10 only.
SELECT
    c.customer_id,
    count(r.rental_id) as total_rentals,
    sum(p.amount) as total_amount
FROM
    customer c
    INNER JOIN rental r ON (c.customer_id = r.customer_id)
    INNER JOIN payment p ON (p.rental_id = r.rental_id)
GROUP BY
    c.customer_id
ORDER BY
    sum(p.amount) desc
LIMIT
    10;

-- Q7 List film categories with more than 60 films, showing category name and film count, sorted by count descending.
SELECT
    c.name AS category_name,
    count(fc.film_id) as film_count
FROM
    category c
    INNER JOIN film_category fc ON (c.category_id = fc.category_id)
GROUP BY
    c.name
HAVING
    count(fc.film_id) > 60
ORDER BY
    count(fc.film_id) desc;

-- Q8 Find all customers who have never made a payment. Return customer ID,first name, and last name.
SELECT
    c.customer_id,
    c.first_name,
    c.last_name
FROM
    customer c
    LEFT JOIN payment p ON (c.customer_id = p.customer_id)
GROUP BY
    c.customer_id,
    p.customer_id
HAVING
    p.customer_id IS NULL;

-- Q9 For each store, calculate total revenue generated specifically from 'Comedy' category film rentals — attribute revenue to the store where the rented item's inventory is held (i.e., via inventory.store_id), not the store where the payment was processed. Show store id and total revenue, sorted by revenue, highest to lowest.
SELECT
    inv.store_id,
    SUM(p.amount) as revenue
FROM
    category c
    JOIN film_category fc ON fc.category_id = c.category_id
    JOIN film f ON f.film_id = fc.film_id
    JOIN inventory inv on f.film_id = inv.film_id
    JOIN rental r ON r.inventory_id = inv.inventory_id
    JOIN payment p ON p.rental_id = r.rental_id
WHERE
    c.name = 'Comedy'
GROUP BY
    inv.store_id
ORDER BY
    SUM(p.amount) DESC;

--Q10 List customers who have rented more than 30 times AND spent more than $150 in total, showing customer name, total rentals, and total amount spent, ordered by total spent descending.
SELECT
    c.first_name,
    count(r.customer_id) as total_rentals,
    sum(p.amount) as total_amount
from
    customer c
    inner join rental r on (c.customer_id = r.customer_id)
    inner join payment p on (p.rental_id = r.rental_id)
GROUP by
    c.first_name
having
    count(r.customer_id) > 30
    and sum(p.amount) > 150
Order by
    sum(p.amount) desc;