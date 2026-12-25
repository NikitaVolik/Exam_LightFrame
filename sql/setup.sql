-- Выполняй в новой отдельной учебной базе.
CREATE DATABASE IF NOT EXISTS exam_lightframe
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE exam_lightframe;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  login VARCHAR(50) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  full_name VARCHAR(100) NOT NULL,
  phone_number VARCHAR(15) NOT NULL,
  email VARCHAR(255) NOT NULL,
  role ENUM('user', 'admin') NOT NULL DEFAULT 'user'
);

CREATE TABLE IF NOT EXISTS items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  title VARCHAR(150) NOT NULL,
  category VARCHAR(150) NOT NULL,
  type_space VARCHAR(150) NOT NULL,
  organizing_shoot VARCHAR(150) NOT NULL,
  start_date DATE NOT NULL,
  start_time TIME NOT NULL,
  payment_method VARCHAR(150) NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);