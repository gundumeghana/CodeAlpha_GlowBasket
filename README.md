# 🌸 Glow Basket

Glow Basket is a full-stack e-commerce web application for beauty, skincare, and makeup products. The platform allows users to browse products, manage their cart and wishlist, place orders, and update their profile information.

---

# 📌 Project Brief

Glow Basket is designed to provide a seamless online shopping experience for beauty and skincare enthusiasts. Users can register, log in, browse products, add items to their cart or wishlist, place orders, and track their purchase history.

### Features

* User Registration & Login
* JWT Authentication
* Product Listing
* Product Details Page
* Search & Category Filter
* Shopping Cart Management
* Wishlist Management
* Checkout & Order Placement
* Order History
* Profile Management
* Responsive Design

---

# 🛠️ Tech Stack

### Frontend

* HTML5
* CSS3
* JavaScript

### Backend

* Node.js
* Express.js

### Database

* MongoDB
* Mongoose

### Authentication

* JWT (JSON Web Token)
* bcrypt.js

---

# 📂 Project Structure

```bash
GlowBasket
│
├── client
│   ├── html
│   ├── css
│   └── js
│
├── server
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   └── server.js
│
└── README.md
```

---

# 🚀 Steps to Access the Project

## Step 1: Extract the Project Folder

Download and extract the project ZIP file.

## Step 2: Open Project in VS Code

Open the extracted GlowBasket folder in Visual Studio Code.

## Step 3: Install Backend Dependencies

Open Terminal 1:

```bash
cd server
npm install
```

## Step 4: Configure Environment Variables

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

## Step 5: Run Backend Server

```bash
cd server
npm start
```

Backend runs at:

```text
http://localhost:5000
```

## Step 6: Run Frontend

Open Terminal 2:

```bash
cd client
cd html
start index.html
```

The application will open in your default browser.

---

# 👤 User Workflow

1. Register a New Account
2. Login to the Application
3. Browse Products
4. View Product Details
5. Add Products to Cart
6. Add Products to Wishlist
7. Proceed to Checkout
8. Place an Order
9. View Order History
10. Update Profile Information

---

# 🔮 Future Enhancements

* Product Reviews & Ratings
* Online Payment Gateway
* Admin Dashboard
* Product Management Panel
* Order Status Tracking
* Email Notifications
* Inventory Management

---

# 📝 Notes

* Ensure MongoDB is running before starting the backend server.
* Backend runs on `http://localhost:5000`
* Frontend is launched through `index.html`
* JWT Authentication is used to protect user-specific routes.

---

# 👨‍💻 Developed By

**Gundu Meghana**

CodeAlpha Internship Project

**Glow Basket – Beauty & Skincare E-Commerce Platform 🌸**
