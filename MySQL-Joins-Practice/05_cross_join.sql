USE shop_join_practice;
SELECT c.customer_name, p.product_name
FROM Customers c
CROSS JOIN Products p;
