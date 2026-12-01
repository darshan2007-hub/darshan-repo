USE shop_join_practice;
SELECT c.customer_id, c.customer_name, o.order_id, o.order_total
FROM Customers c
INNER JOIN Orders o ON c.customer_id = o.customer_id;
