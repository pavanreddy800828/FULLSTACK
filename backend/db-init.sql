CREATE DATABASE IF NOT EXISTS skillAcademy;
USE skillAcademy;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS courses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  imgLink VARCHAR(255),
  duration VARCHAR(100),
  cost DECIMAL(10,2) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS enrollments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  course_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (course_id) REFERENCES courses(id),
  UNIQUE KEY user_course_unique (user_id, course_id)
);

INSERT IGNORE INTO courses (id, name, description, imgLink, duration, cost)
VALUES
  (1, 'JavaScript Basics', 'Intro to JS', 'https://via.placeholder.com/200', '4 Weeks', 499.00),
  (2, 'React Advance', 'Deep dive React', 'https://via.placeholder.com/200', '6 Weeks', 799.00),
  (3, 'Node.js API Dev', 'Build APIs with Node', 'https://via.placeholder.com/200', '8 Weeks', 999.00);
