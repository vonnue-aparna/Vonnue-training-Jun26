
--Q1- List all customers whose first name starts with a given letter (e.g., 'A'),
-- ordered alphabetically. 

-- Replace with any alphabet as you LIKE
select * from customer where first_name ILIKE 'J%' ORDER BY first_name ;


-- Q2 List all films longer than 120 minutes, showing title and length, longest
-- first, top 10 only.
select title,length from film where length > 120 ORDER BY length DESC LIMIT 10;

-- Q3. List all distinct film ratings present in the database.
select DISTINCT rating from film ;


-- Q4. For every language in the language table, show the number of films
-- available in that language — including languages with zero films.
-- Order by film count descending.

 select name, COUNT(*) AS film_count from language LEFT JOIN film USING(language_id) GROUP BY language_id;


-- Q5. List every staff member's first name, last name, and store ID, ordered
-- by store ID.
select first_name,last_name,store_id from staff ORDER BY store_id;

-- Q6.For each customer, return the total number of rentals and the total
-- amount paid, ordered by total paid descending, top 10 only.
select customer.customer_id ,COUNT(*) as no_of_rentals,SUM(amount) as total_amount from customer INNER JOIN rental USING(customer_id) INNER JOIN payment USING(customer_id) GROUP BY customer.customer_id ORDER BY SUM(amount) DESC LIMIT 10;



-- Q.7 List film categories with more than 60 films, showing category name
-- and film count, sorted by count descending.

select name,COUNT(*) as film_count from category inner join film_category using(category_id) GROUP BY category_id HAVING COUNT(*)>60 ORDER BY COUNT(*) DESC;



-- Q8.Find all customers who have never made a payment. Return customer ID,
-- first name, and last name.
select customer_id,first_name,last_name from customer LEFT JOIN payment USING(customer_id) WHERE payment.payment_id IS NULL;



-- Q9.For each store, calculate total revenue generated specifically from
-- 'Comedy' category film rentals — attribute revenue to the store where the
-- rented item's inventory is held (i.e., via inventory.store_id), not the store
-- where the payment was processed. Show store id and total revenue,
-- sorted by revenue, highest to lowest.
 select store_id, SUM(amount) as revenue from inventory INNER JOIN film_category USING(film_id) INNER JOIN category USING (category_id) INNER JOIN
 rental USING(inventory_id) INNER JOIN payment USING(rental_id) WHERE category.name='Comedy' GROUP BY store_id;




-- Q10.List customers who have rented more than 30 times AND spent more than
-- $150 in total, showing customer name, total rentals, and total amount
-- spent, ordered by total spent descending.

select first_name,last_name,COUNT(*) as total_rentals,SUM(amount) as total_amount from customer INNER JOIN rental USING(customer_id) INNER JOIN payment USING(rental_id) GROUP BY customer.customer_id HAVING COUNT(*)>30 AND SUM(amount)>150 ORDER BY SUM(amount) DESC;