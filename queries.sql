select * 
from customer
where customer.first_name = "a%" ;

select * 
from film
where film.length > 120;

SELECT DISTINCT rating
from film;

SELECT film.title 
FROM film
GROUP BY film.language_id;

-- List every staff member's first name, last name, and store ID, ordered
-- by store ID.
select staff.first_name, staff.last_name, staff.store_id
from staff
ORDER BY staff.store_id;

-- For each customer, return the total number of rentals and the total
-- amount paid, ordered by total paid descending, top 10 only.

select customer.first_name, customer.last_name, sum(payment.amount) 
from customer INNER JOIN payment 
GROUP BY payment.customer_id; 

-- List film categories with more than 60 films, showing category name
-- and film count, sorted by count descending.

select category.name,  count(film_category.film_id)
from category.category_id inner JOIN film_category.category_id
GROUP BY film_category.category_id;

-- Find all customers who have never made a payment. Return customer ID,
-- first name, and last name.

select customer.customer_id 
from customer.customer_id INNER JOIN payment.customer_id as c
where customer.customer_id not in c;