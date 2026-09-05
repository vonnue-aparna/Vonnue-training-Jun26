-----Q 1--------
select * from customer where first_name like 'A%' ORDER BY first_name;
-----Q 2--------
select title,length from film where length>120 ORDER BY length desc LIMIT 10;

-----Q 3--------
select DISTINCT rating from film; 

-----Q 4--------
select name,count(film.language_id) from film RIGHT JOIN language on film.language_id=language.language_id GROUP BY name;

-----Q 5--------
SELECT first_name,last_name,store_id from staff ORDER BY store_id;

-----Q 6--------
select rental.customer_id,count(*),SUM(amount) from rental INNER join payment on payment.rental_id=rental.rental_id GROUP BY(rental.customer_id) ORDER BY SUM(amount) desc LIMIT 10;

-----Q 7--------
select name,count(*) as film_count from film_category INNER join category on film_category.category_id=category.category_id GROUP BY name HAVING COUNT(*)>60 ORDER BY COUNT(*) desc;

-----Q 8----------
select customer_id,first_name,last_name from customer where customer_id not in (select distinct customer_id from payment );



-----Q 10------
select first_name,count(*),SUM(amount) from rental INNER join payment on payment.rental_id=rental.rental_id INNER JOIN customer on customer.customer_id=rental.customer_id GROUP BY(first_name) HAVING COUNT(*)>30 AND SUM(amount)>150 ORDER BY SUM(amount) desc;