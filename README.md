<p align="center">
  <img width="100%" src="https://capsule-render.vercel.app/api?type=waving&height=220&text=Realtime%20Chat%20App&fontSize=44&color=0:111827,100:2563eb&fontColor=ffffff" alt="Realtime Chat App banner" />
</p>

# Realtime Chat App with PHP

A PHP and MySQL chat application with user authentication, profile images, online user discovery, and direct messaging.

## Project Concept

The application provides a lightweight realtime-style messaging experience where users can create an account, sign in, see other users, and exchange messages through a simple chat interface.

## Features

- User registration and login
- Session-based authentication
- User profile images
- User list and availability flow
- One-to-one messaging
- AJAX-powered frontend interactions
- MySQL-backed user and message data

## Tech Stack

- PHP
- MySQL / MySQLi
- JavaScript
- AJAX
- HTML5
- CSS3

## Local Setup

The database configuration expects a local MySQL database named `chat`.

```php
$hostname = "localhost";
$username = "root";
$password = "";
$dbname = "chat";
```

Clone the project into your PHP server directory, create/import the required database tables, and open the application through your local server.

```bash
git clone https://github.com/AbdUlkaderAlmalky/ChatApp-with-php.git
```

## Purpose

This project demonstrates the fundamentals of building a database-backed messaging application with PHP sessions, asynchronous requests, and a simple user-focused interface.
