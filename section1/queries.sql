-- 2 List all films longer than 120 minutes, showing title and length, longest first, top 10 only.
select title, length from film where length>120 order by length desc limit 10;


-- 3 List all distinct film ratings present in the database.
select distinct rating from film;

-- 4 For every language in the language table, show the number of films available in that language — including languages with zero films. Order by film count descending.
select l.name, count(f.film_id) from language as l left join film as f on l.language_id=f.language_id group by l.name;

-- 5 List every staff member's first name, last name, and store ID, ordered by store ID.
select first_name, last_name, store_id from staff order by store_id;

-- 8 Find all customers who have never made a payment. Return customer ID, first name, and last name.
select customer_id, first_name, last_name from customer as topc where topc.customer_id not in(select c.customer_id from customer as c join payment as p on c.customer_id=p.customer_id);

-- 7 List film categories with more than 60 films, showing category name and film count, sorted by count descending.

select ct_films_counts.category_id, ct.name, films_count from (select c.category_id, count(c.film_id) as films_count from film_category as c group by c.category_id) as ct_films_counts join category as ct on ct_films_counts.category_id=ct.category_id where films_count>60 order by films_count desc;

-- 6 For each customer, return the total number of rentals and the total amount paid, ordered by total paid descending, top 10 only.

select p.customer_id, c.first_name, c.last_name, sum(p.amount) as total_paid, count(p.rental_id) as rentals_count from payment as p join customer as c on p.customer_id=c.customer_id group by p.customer_id, c.first_name, c.last_name order by total_paid desc limit 10;




-- 10 List customers who have rented more than 30 times AND spent more than $150 in total, showing customer name, total rentals, and total amount spent, ordered by total spent descending.
-- rented mtimes > 30
select customer_id, rentals_count from (select r.customer_id, count(r.rental_id) as rentals_count from rental as r group by r.customer_id) where rentals_count>30;

-- spend > 150

select customer_id, total_spend from (select p.customer_id, sum(p.amount) as total_spend from payment as p  group by p.customer_id) where total_spend>150;

-- 