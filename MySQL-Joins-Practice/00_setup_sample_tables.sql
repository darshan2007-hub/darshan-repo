CREATE DATABASE IF NOT EXISTS shop_join_practice;
USE shop_join_practice;

DROP TABLE IF EXISTS Employees;
DROP TABLE IF EXISTS Orders;
DROP TABLE IF EXISTS Customers;
DROP TABLE IF EXISTS Products;

CREATE TABLE Customers (
    customer_id INT PRIMARY KEY,
    customer_name VARCHAR(60),
    city VARCHAR(50)
);

CREATE TABLE Orders (
    order_id INT PRIMARY KEY,
    customer_id INT,
    product_id INT,
    order_total DECIMAL(10,2)
);

CREATE TABLE Products (
    product_id INT PRIMARY KEY,
    product_name VARCHAR(60),
    category VARCHAR(40)
);

CREATE TABLE Employees (
    employee_id INT PRIMARY KEY,
    employee_name VARCHAR(60),
    manager_id INT
);

INSERT INTO Customers VALUES
(1, 'Meera', 'Chennai'),
(2, 'Kavin', 'Coimbatore'),
(3, 'Nila', 'Madurai'),
(4, 'Rohan', 'Salem'),
(5, 'Ishaan', 'Trichy');

INSERT INTO Products VALUES
(201, 'Keyboard', 'Accessories'),
(202, 'Monitor', 'Display'),
(203, 'Mouse', 'Accessories'),
(204, 'Webcam', 'Electronics');

INSERT INTO Orders VALUES
(501, 1, 201, 1200.00),
(502, 2, 202, 8500.00),
(503, 1, 203, 650.00),
(504, 4, 204, 2100.00);

INSERT INTO Employees VALUES
(10, 'Sanjay', NULL),
(11, 'Ananya', 10),
(12, 'Vikram', 10),
(13, 'Farah', 11),
(14, 'Dev', 11);
