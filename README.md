# Full-Stack E-Commerce Platform

A modern, responsive e-commerce platform built with React, Redux, Spring Boot, and MySQL. This application provides a complete shopping experience with user authentication, product browsing, cart management, checkout process, and order tracking.

## Features

### User Features
- User registration and authentication
- Browse products with filtering and sorting options
- Product search functionality
- Product details view
- Shopping cart management
- Secure checkout process with Stripe integration
- Order history and tracking
- User profile management

### Admin Features
- Admin dashboard with sales analytics
- Product management (CRUD operations)
- Order management and status updates
- User management
- Inventory tracking

## Tech Stack

### Frontend
- React.js for UI components
- Redux for state management
- React Router for navigation
- Bootstrap for responsive design
- Axios for API requests
- Stripe for payment processing

### Backend
- Spring Boot for REST API
- Spring Security for authentication
- Spring Data JPA for database operations
- MySQL for data storage
- JWT for secure authentication

## Project Structure

### Frontend Structure
```
frontend/
├── public/
├── src/
│   ├── components/
│   │   ├── admin/         # Admin dashboard components
│   │   ├── auth/          # Authentication components
│   │   ├── cart/          # Shopping cart components
│   │   ├── checkout/      # Checkout process components
│   │   ├── home/          # Home page components
│   │   ├── layout/        # Layout components (Navbar, Footer, etc.)
│   │   ├── order/         # Order management components
│   │   ├── product/       # Product components
│   │   └── routing/       # Route protection components
│   ├── redux/
│   │   ├── actions/       # Redux actions
│   │   └── reducers/      # Redux reducers
│   ├── utils/             # Utility functions
│   ├── App.js             # Main application component
│   └── index.js           # Entry point
└── package.json
```

### Backend Structure
```
backend/
├── src/
│   ├── main/
│   │   ├── java/com/ecommerce/
│   │   │   ├── config/           # Configuration classes
│   │   │   ├── controller/       # REST controllers
│   │   │   ├── dto/              # Data Transfer Objects
│   │   │   ├── exception/        # Custom exceptions
│   │   │   ├── model/            # Entity classes
│   │   │   ├── repository/       # Data repositories
│   │   │   ├── security/         # Security configuration
│   │   │   ├── service/          # Business logic
│   │   │   └── EcommerceApplication.java
│   │   └── resources/
│   │       ├── application.properties
│   │       └── static/
│   └── test/                     # Unit and integration tests
└── pom.xml
```

## Getting Started

### Prerequisites
- Node.js and npm
- Java 11 or higher
- Maven
- MySQL

### Frontend Setup
1. Navigate to the frontend directory
   ```
   cd frontend
   ```
2. Install dependencies
   ```
   npm install
   ```
3. Start the development server
   ```
   npm start
   ```

### Backend Setup
1. Configure MySQL database in `application.properties`
2. Navigate to the backend directory
   ```
   cd backend
   ```
3. Build the application
   ```
   mvn clean install
   ```
4. Run the application
   ```
   mvn spring-boot:run
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login a user
- `GET /api/auth/user` - Get current user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/{id}` - Get a specific product
- `POST /api/products` - Create a new product (Admin)
- `PUT /api/products/{id}` - Update a product (Admin)
- `DELETE /api/products/{id}` - Delete a product (Admin)

### Cart
- `GET /api/cart` - Get user's cart
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/{itemId}` - Update cart item
- `DELETE /api/cart/{itemId}` - Remove item from cart
- `DELETE /api/cart` - Clear cart

### Orders
- `GET /api/orders` - Get user's orders
- `GET /api/orders/{id}` - Get a specific order
- `POST /api/orders` - Create a new order
- `PUT /api/orders/{id}/status` - Update order status (Admin)

## License
This project is licensed under the MIT License - see the LICENSE file for details.