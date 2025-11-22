# Experiment 5: Basic CRUD - Update Operation

## Project Overview
This project demonstrates the **Update operation** of the CRUD (Create, Read, Update, Delete) cycle using **Node.js** and **MySQL**. The main focus is allowing users to **edit their profile information**, such as their **name** or **email**, and securely update the database. The project also showcases the use of **prepared statements** to prevent SQL injection attacks.

---

## Features
- Display existing user data in an editable form.
- Node.js server receives updated data via **POST** requests.
- Update the corresponding record in the **MySQL database** using the `UPDATE` query.
- Provides feedback to the user for success or failure of the update operation.
- Secure database interaction using **prepared statements**.
- Easy-to-understand front-end form for user interaction.

---

## Requirements
- **Node.js** installed
- **MySQL** database running
- Node.js packages:
  - `express`
  - `mysql2`
  - `body-parser` (optional, for parsing form data)
- A table in MySQL (e.g., `users`) with columns like:
  - `id` (INT, Primary Key, Auto Increment)
  - `name` (VARCHAR)
  - `email` (VARCHAR)
  - `password` (VARCHAR)

---

## Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/Jwngma1043/Update-Operation.git
