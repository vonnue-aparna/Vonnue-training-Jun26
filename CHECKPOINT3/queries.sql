-- Q1 List all customers whose first name starts with a given letter (e.g., 'A'),ordered alphabetically.
select * from customer where first_name like 'A%'order by first_name ASC
---Q2List all films longer than 120 minutes, showing title and length, longest first, top 10 only.
select title,length from film where length>120 order by length DESC limit 10;
---Q3List all distinct film ratings present in the database.
select distinct  rating from film;
---Q4For every language in the language table, show the number of films available in that language — including languages with zero films. Order by film count descending.
select count(film_id),language_id from film group by language_id order by DESC;
-- Q5List every staff member's first name, last name, and store ID, ordered by store ID
select  first_name, last_name,store_id  from staff order by store_id;
--Q7List film categories with more than 60 films, showing category name and film count, sorted by count descending.
select count(f.film_id),c.name from film_category f join category c on c.category_id=f.category_id group by c.category_id having count(f.film_id)>60 order by count(f.film_id) desc;
--Q8Find all customers who have never made a payment. Return customer ID, first name, and last name
select customer_id,first_name,last_name from customer where customer_id not in(select customer_id from payment);