-- 1. List all customers whose first name starts with a given letter (e.g., 'A'),ordered alphabetically.
SELECT
    first_name
from
    customer
WHERE
    first_name LIKE 'A%'
ORDER BY
    first_name;

-- 2. List all films longer than 120 minutes, showing title and length, longest first, top 10 only.
SELECT
    title,
    description,
    length
FROM
    film
WHERE
    length > 120
ORDER BY
    length DESC
LIMIT
    10;

-- 3. List all distinct film ratings present in the database.
SELECT DISTINCT
    rating
FROM
    film;

-- 4. For every language in the language table, show the number of films available in that language — including languages with zero films. Order by film count descending.
SELECT
    l.language_id,
    l.name,
    count(f.film_id) as number_of_films
FROM
    language as l
    LEFT JOIN film as f on f.language_id = l.language_id
GROUP BY
    l.language_id,
    l.name
ORDER BY
    count(f.film_id) DESC;

-- 5. List every staff member's first name, last name, and store ID, ordered by store ID.
SELECT
    s.first_name,
    s.last_name,
    st.store_id
FROM
    store as st
    JOIN staff as s on s.store_id = st.store_id
ORDER BY
    st.store_id;

-- 6. For each customer, return the total number of rentals and the total amount paid, ordered by total paid descending, top 10 only.
SELECT
    c.customer_id,
    c.first_name,
    COUNT(r.rental_id),
    SUM(p.amount) as total_amount_paid
FROM
    customer as c
    JOIN rental as r ON c.customer_id = r.customer_id
    JOIN payment as p ON p.rental_id = r.rental_id
GROUP BY
    c.customer_id,
    c.first_name
ORDER BY
    SUM(p.amount) DESC
LIMIT
    10;

-- 7. List film categories with more than 60 films, showing category name and film count, sorted by count descending.
SELECT
    c.category_id,
    c.name as category_name,
    COUNT(f.film_id) as total_count
FROM
    category as c
    JOIN film_category as fc ON fc.category_id = c.category_id
    JOIN film as f ON f.film_id = fc.film_id
GROUP BY
    c.category_id,
    c.name
HAVING
    COUNT(f.film_id) > 60;

-- 8. Find all customers who have never made a payment. Return customer ID, first name, and last name.
SELECT
    c.customer_id,
    c.first_name,
    c.last_name
FROM
    customer as c
    LEFT JOIN payment as P on c.customer_id = p.customer_id
WHERE
    p.customer_id is null;

----

SELECT
    c.customer_id,
    c.first_name,
    c.last_name
FROM
    customer as c
    LEFT JOIN payment as P on c.customer_id = p.customer_id
WHERE
    c.customer_id NOT IN (
        SELECT
            customer_id
        from
            payment
    ); 

-- 9. For each store, calculate total revenue generated specifically from 'Comedy' category film rentals — attribute revenue to the store where the
-- rented item's inventory is held (i.e., via inventory.store_id), not the store where the payment was processed. Show store id and total revenue,
-- sorted by revenue, highest to lowest.
SELECT
    inv.store_id,
    SUM(p.amount) as total_revenue
FROM
    category as c
    JOIN film_category as fc ON fc.category_id = c.category_id
    JOIN film as f ON f.film_id = fc.film_id
    JOIN inventory as inv on f.film_id = inv.film_id
    JOIN rental as r ON r.inventory_id = inv.inventory_id
    JOIN payment as p ON p.rental_id = r.rental_id
WHERE
    c.name = 'Comedy'
GROUP BY
    inv.store_id
ORDER BY 
    SUM(p.amount) DESC;

-- 10. List customers who have rented more than 30 times AND spent more than $150 in total, showing customer name, total rentals, and total amount
--spent, ordered by total spent descending.
SELECT
    c.customer_id,
    c.first_name,
    COUNT(r.rental_id) as total_rentals,
    SUM(p.amount) as total_amount
FROM
    customer as c
    JOIN rental as r ON c.customer_id = r.customer_id
    JOIN payment as p ON r.rental_id = p.rental_id
GROUP BYq   
    c.customer_id,
    c.first_name
HAVING
    COUNT(r.rental_id) > 30
    AND SUM(p.amount) > 150
ORDER BY
    SUM(p.amount) DESC;