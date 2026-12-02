USE normalization_practice;
DROP TABLE IF EXISTS Student;
DROP TABLE IF EXISTS Department;

CREATE TABLE Department (
    department_id INT PRIMARY KEY,
    department_name VARCHAR(50) NOT NULL,
    department_office VARCHAR(50)
);

CREATE TABLE Student (
    student_id INT PRIMARY KEY,
    student_name VARCHAR(50) NOT NULL,
    department_id INT,
    FOREIGN KEY (department_id) REFERENCES Department(department_id)
);

INSERT INTO Department VALUES
(301,'CSE','Block A'),
(302,'ECE','Block B'),
(303,'IT','Block C');

INSERT INTO Student VALUES
(111,'Arun',301),
(112,'Priya',301),
(113,'Rahul',302),
(114,'Nisha',303);

SELECT s.student_id, s.student_name, d.department_name, d.department_office
FROM Student s
JOIN Department d ON s.department_id = d.department_id;
