USE shop_join_practice;
SELECT customer_id, customer_name, order_id, order_total
FROM Customers
NATURAL JOIN Orders;
