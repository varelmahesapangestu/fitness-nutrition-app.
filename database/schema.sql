CREATE DATABASE IF NOT EXISTS nutrifit;
USE nutrifit;

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100) UNIQUE,
    password VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS nutrition (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    food_name VARCHAR(100),
    calories INT,
    protein INT,
    carbs INT,
    fat INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS activities (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    activity_name VARCHAR(100),
    duration INT,
    calories_burned INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
