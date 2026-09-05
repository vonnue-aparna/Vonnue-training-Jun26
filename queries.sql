-- List all customers whose first name starts with a given letter (e.g., 'A'),
-- ordered alphabetically.
SELECT * FROM "customer" where first_name like 'A%' order by first_name;

-- List all films longer than 120 minutes, showing title and length, longest
-- first, top 10 only.
SELECT title, length FROM "film" where length > 120 order by length desc limit 10;

-- List all distinct film ratings present in the database.
SELECT distinct rating from "film"; 

-- For every language in the language table, show the number of films
-- available in that language — including languages with zero films.
-- Order by film count descending.
SELECT count(*),language.language_id from "film", "language" group by "language".language_id having film.language_id = language.language_id;

-- List every staff member's first name, last name, and store ID, ordered
-- by store ID.
SELECT first_name, last_name, store_id from "staff" order by staff_id;

-- For each customer, return the total number of rentals and the total
-- amount paid, ordered by total paid descending, top 10 only.
SELECT count(*), customer.customer_id, sum(payment.amount) as total 
from "customer", "rental", "payment" 
where rental.customer_id = customer.customer_id and payment.customer_id = customer.customer_id and rental.rental_id = payment.rental_id 
group by "customer"."customer_id"
order by total desc
limit 10;

-- List film categories with more than 60 films, showing category name
-- and film count, sorted by count descending.
SELECT category.name, count(*) as film_count from category, film_category 
where film_category.category_id = category.category_id
group by category.category_id
having count(*) > 60
order by film_count desc;
