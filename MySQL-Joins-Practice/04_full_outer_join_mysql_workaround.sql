USE shop_join_practice;
SELECT c.customer_id, c.customer_name, o.order_id, o.order_total
FROM Customers c
LEFT JOIN Orders o ON c.customer_id = o.customer_id
UNION
SELECT c.customer_id, c.customer_name, o.order_id, o.order_total
FROM Customers c
RIGHT JOIN Orders o ON c.customer_id = o.customer_id;
