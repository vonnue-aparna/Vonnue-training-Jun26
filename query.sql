-- 1.  List all customers whose first name starts with a given letter (e.g., 'A'), ordered alphabetically.

SELECT * 
FROM customer 
WHERE first_name LIKE 'A%';


-- 2 List all films longer than 120 minutes, showing title and length, longest first, top 10 only.

SELECT title , length
FROM film
WHERE length > 120
ORDER BY length DESC
LIMIT 10;


-- 3 .List all distinct film ratings present in the database.

SELECT DISTINCT rating FROM film;


-- 4. For every language in the language table, show the number of films available in that language — including languages with zero films. Order by film count descending.


SELECT l.name , count(title) as number_of_film
FROM language l 
LEFT JOIN film f
ON l.language_id = f.language_id
GROUP BY l.name
    ORDER BY count(title) DESC;

-- 5. List every staff member's first name, last name, and store ID, ordered by store ID.

SELECT first_name , last_name , store_id 
FROM staff
ORDER BY store_id;

--6 For each customer, return the total number of rentals and the total amount paid, ordered by total paid descending, top 10 only.

SELECT c.first_name,count(p.customer_id) as total_rent,p.customer_id, sum(amount) as total_amount
FROM customer c
join rental r 
on c.customer_id=r.customer_id
join payment p
on p.customer_id=c.customer_id and r.rental_id=p.rental_id
group by p.customer_id,c.first_name
 limit 10;

-- 7 List film categories with more than 60 films, showing category name and film count, sorted by count descending.

SELECT c.name,count(film_id) as film_count
FROM category c
JOIN film_category fc
ON c.category_id = fc.category_id
group by fc.category_id , c.name
having count(film_id) > 60
order by count(film_id) desc;


-- 8 Find all customers who have never made a payment. Return customer ID, first name, and last name.

SELECT first_name , last_name ,customer_id
FROM customer
where customer_id not in(
    SELECT customer_id FROM payment
);


-- --9 For each store, calculate total revenue generated specifically FROM
-- 'Comedy' category film rentals — attribute revenue to the store where the
-- rented item's inventory is held (i.e., via inventory.store_id), not the store
-- where the payment was processed. Show store id and total revenue,
-- sorted by revenue, highest to lowest.


select title ,c.name from 
film f
join
film_category fc
on fc.film_id =f.film_id
join category c 
on fc.category_id = c.category_id
join inventory i 
on f.film_id = i.film_id
join rental r 
on r.inventory_id=i.inventory_id
join payment p
on r.rental_id=p.rental_id
group by title, c.name
having c.name='Comedy'
limit 10
;





-- 10 List customers who have rented more than 30 times AND spent more than $150 in total, showing customer name, total rentals, and total amount spent, ordered by total spent descending


SELECT first_name ,count(amount) as total_spend, count(p.rental_id) as total_rent
FROM customer c
join payment p
on c.customer_id = p.customer_id
group by p.customer_id , c.first_name
having count(amount) > 150 and count(p.rental_id) > 30
order by total_spend desc;