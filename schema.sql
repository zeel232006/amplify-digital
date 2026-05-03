-- ===================================================
-- Amplify Digital — MySQL Database Schema
-- Run this in MySQL Workbench to set up the database
-- ===================================================

CREATE DATABASE IF NOT EXISTS amplify_digital;
USE amplify_digital;

-- Contact form submissions
CREATE TABLE IF NOT EXISTS contacts (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    name       VARCHAR(100)  NOT NULL,
    email      VARCHAR(255)  NOT NULL,
    subject    VARCHAR(200)  NOT NULL,
    message    TEXT          NOT NULL,
    created_at DATETIME      DEFAULT CURRENT_TIMESTAMP
);

-- Newsletter subscriptions
CREATE TABLE IF NOT EXISTS newsletter (
    id            INT AUTO_INCREMENT PRIMARY KEY,
    email         VARCHAR(255) NOT NULL UNIQUE,
    subscribed_at DATETIME     DEFAULT CURRENT_TIMESTAMP
);

-- Pricing Plan Requests 
CREATE TABLE plan_requests (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    plan       VARCHAR(50)   NOT NULL,
    name       VARCHAR(100)  NOT NULL,
    email      VARCHAR(255)  NOT NULL,
    company    VARCHAR(100),
    phone      VARCHAR(20),
    budget     VARCHAR(100),
    goals      TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
