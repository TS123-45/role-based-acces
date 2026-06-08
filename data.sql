create database roledb;

use roledb;

CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(100) UNIQUE,
    password VARCHAR(255),
    role ENUM('admin','student') DEFAULT 'student'
);

select * from users;

CREATE TABLE viewtable (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  age INT,
  city VARCHAR(100)
);

INSERT INTO viewtable (name, age, city)
VALUES
('Tony', 20, 'Chennai'),
('Ravi', 25, 'Mumbai'),
('Priya', 22, 'Delhi');

SELECT * FROM viewtable;
