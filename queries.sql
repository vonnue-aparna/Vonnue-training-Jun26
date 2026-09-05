--  1. List all customers whose first name starts with a given letter (e.g., 'A'),
-- ordered alphabetically.

SELECT * FROM customer WHERE first_name LIKE 'A%' ORDER BY first_name;

-- 2.List all films longer than 120 minutes, showing title and length, longest
-- first, top 10 only.

SELECT title,length FROM FILM WHERE length >120 ORDER BY length DESC LIMIT 10;

-- 3. List all distinct film ratings present in the database.

SELECT DISTINCT rating FROM film;

-- 4.For every language in the language table, show the number of films
-- available in that language — including languages with zero films.
-- Order by film count descending.

SELECT language.name,COUNT(*) as number_of_films FROM language LEFT JOIN film ON language.language_id = film.language_id GROUP BY language.name ORDER BY count(*) DESC; 

-- 5.List every staff member's first name, last name, and store ID, ordered
-- by store ID.

SELECT first_name,last_name,store_id FROM staff ORDER BY store_id;

-- 6.For each customer, return the total number of rentals and the total
-- amount paid, ordered by total paid descending, top 10 only.

SELECT customer.customer_id,COUNT(*) as number_of_rentals ,SUM(amount) as total_amount FROM customer INNER JOIN rental on customer.customer_id = rental.customer_id INNER JOIN payment on customer.customer_id = payment.customer_id GROUP BY customer.customer_id ORDER BY  SUM(amount) DESC LIMIT 10;

-- 7.List film categories with more than 60 films, showing category name
-- and film count, sorted by count descending.

SELECT name,COUNT(*) as film_count from film_category inner join category on film_category.category_id = category.category_id GROUP BY film_category.category_id,name HAVING COUNT(*) > 60 ORDER BY COUNT(*) DESC;

-- 8.Find all customers who have never made a payment. Return customer ID,
-- first name, and last name.

SELECT customer.customer_id,first_name,last_name FROM customer LEFT JOIN payment ON customer.customer_id = payment.customer_id WHERE payment_id IS NULL;

-- 9.For each store, calculate total revenue generated specifically from
-- 'Comedy' category film rentals — attribute revenue to the store where the
-- rented item's inventory is held (i.e., via inventory.store_id), not the store
-- where the payment was processed. Show store id and total revenue,
-- sorted by revenue, highest to lowest.

SELECT store.store_id,SUM(amount) as total_revenue FROM payment inner join rental on payment.rental_id = rental.rental_id inner join inventory on rental.inventory_id = inventory.inventory_id inner join store on inventory.store_id = store.store_id WHERE inventory.film_id IN (SELECT film_id from film_category join category on film_category.category_id = category.category_id WHERE name = 'Comedy') GROUP BY store.store_id ORDER BY SUM(amount) DESC;

-- 10.List customers who have rented more than 30 times AND spent more than
-- $150 in total, showing customer name, total rentals, and total amount
-- spent, ordered by total spent descending.

SELECT customer.first_name,customer.last_name , COUNT(*) as total_rentals , SUM(amount) as total_amount FROM rental join payment  on rental.rental_id = payment.rental_id join customer on rental.customer_id = customer.customer_id GROUP BY customer.customer_id HAVING SUM(amount) > 150 AND COUNT(*)>30 ORDER BY SUM(amount) DESC;