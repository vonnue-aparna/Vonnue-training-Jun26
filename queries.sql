-- 1
SELECT *
FROM customer
WHERE
    first_name LIKE('A%')
ORDER BY first_name ASC;

-- 2
SELECT title, length
FROM film
WHERE
    length > 120
ORDER BY length DESC
LIMIT 10;

--3
SELECT DISTINCT rating FROM film;

-- 4 --
SELECT language.name, COUNT(*)
FROM language
    LEFT JOIN film ON language.language_id = film.language_id
GROUP BY
    language.name;

-- 5
SELECT first_name, last_name, store_id FROM staff ORDER BY store_id;

-- 6
SELECT customer.customer_id, customer.first_name, COUNT(rental.rental_id), sum(payment.amount) as total_paid
from
    rental
    INNER JOIN customer ON rental.customer_id = customer.customer_id
    INNER JOIN payment ON payment.customer_id = customer.customer_id
GROUP BY
    customer.customer_id
ORDER BY total_paid DESC
LIMIT 10;

--7
SELECT name, COUNT(*) as film_count
FROM category
    JOIN film_category ON category.category_id = film_category.category_id
GROUP BY
    name
HAVING
    COUNT(*) > 60
ORDER BY film_count DESC;

-- 8 --
select customer.customer_id, first_name, last_name
from customer
    INNER JOIN payment ON customer.customer_id = payment.customer_id
WHERE
    payment_id IS NULL;

-- 9

-- 10

SELECT rental.customer_id, customer.first_name, COUNT(*) as total_rentals
FROM rental
    JOIN customer ON rental.customer_id = customer.customer_id
GROUP BY
    rental.customer_id,
    customer.first_name
HAVING
    COUNT(*) > 30;