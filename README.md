# Store Management Backend API

## Project Overview

This project is a **Node.js + Express backend application** that provides APIs for managing a store system.
It connects to **MongoDB Atlas** to store and retrieve data and allows operations like creating, retrieving, updating, and deleting records through REST APIs.

The server runs locally and exposes endpoints that can be tested using **Postman or browser requests**.

---

# Technologies Used

* **Node.js** – JavaScript runtime used to run the server.
* **Express.js** – Framework used to create API routes.
* **MongoDB Atlas** – Cloud database used for storing application data.
* **Mongoose** – ODM used for interacting with MongoDB.
* **dotenv** – Loads environment variables securely from `.env`.
* **cors** – Allows cross-origin API requests.
* **nodemon** – Automatically restarts the server during development.

---

# Project Structure

```
project-folder
│
├── models
│   └── Product.js        # Database schema for products
│
├── routes
│   └── productRoutes.js  # API routes for product operations
│
├── .env                  # Environment variables (MongoDB URI etc.)
├── server.js             # Main entry point of the application
├── package.json          # Project dependencies and scripts
└── README.md             # Project documentation
```

---

# Installation and Setup

## 1 Install Node.js

Download and install Node.js from
https://nodejs.org

Verify installation:

```
node -v
npm -v
```

---

# 2 Clone or Download Project

```
git clone <repository-url>
cd project-folder
```

Or extract the project folder manually.

---

# 3 Install Dependencies

Run the following command inside the project directory:

```
npm install
```

This installs all required packages such as Express, Mongoose, dotenv, cors, and nodemon.

---

# 4 Configure Environment Variables

Create a `.env` file in the root folder.

Example:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

The MongoDB URI is obtained from **MongoDB Atlas cluster connection settings**.

---

# 5 Run the Server

Start the server using:

```
npm start
```

Or if nodemon is configured:

```
nodemon server.js
```

Server will run on:

```
http://localhost:5000
```

---

# API Endpoints

## Base URL

```
http://localhost:5000
```

### Get All Products

```
GET /products
```

Returns all products stored in the database.

---

### Add New Product

```
POST /products
```

Example JSON Body:

```
{
  "name": "Laptop",
  "price": 50000,
  "quantity": 10
}
```

Adds a new product to the database.

---

### Get Product By ID

```
GET /products/:id
```

Returns a specific product using its MongoDB ID.

---

### Update Product

```
PUT /products/:id
```

Updates product details.

---

### Delete Product

```
DELETE /products/:id
```

Deletes a product from the database.

---

# Database

The application uses **MongoDB Atlas cloud database**.

Data is stored in collections inside the database defined in the **MONGO_URI** environment variable.

---

# Testing the API

APIs can be tested using:

* Postman
* Thunder Client (VS Code extension)
* Browser for GET requests

---

# Author

Developed as part of a **Node.js backend project for academic purposes**.
