E-Commerce React App  
Project-name : eshop-app
📖 Project Overview

This is a React + Redux Toolkit-based E-Commerce application with a mock backend using JSON Server.
It allows users to browse, view, and add products to a shopping cart.
Admins can add or edit products.

=> Key Features

Built with React (Vite) for fast development
Redux Toolkit for state management
Axios for API Handling
JSON Server as a mock backend (CRUD operations)
Toast notifications and form validation 

=>Setup & Run Instructions
git clone https://github.com/chandanagowdav/react-assignment
cd eshop-app
 Run JSON Server:
 Endpoints of backnd 
 http://localhost:5000/products
http://localhost:5000/cart


=> Folder structure
src/
 ├── store.js
 │       → Configures Redux store.
 │
 ├── common/
 │    ├── constants/
 │    │    └── textConstants.js → Holds static labels & messages.
 │    └── util/
 │         ├── api/
 │         │    └── axiosInstance.js → Centralized Axios setup.
 │         └── validator.js →  form validation helpers.
 │
 ├── components/
 │    └── ui/
 │         ├── Navbar.jsx → Top navigation bar.
 │         └── Footer.jsx → Page footer.
 │
 ├── features/
 │    ├── admin/
 │    │    └── AddProduct.jsx → Admin product creation page.
 │    ├── cart/
 │    │    ├── Cart.jsx → Shopping cart page.
 │    │    └── CartSlice.js → Redux cartSlice for cart operations.
 │    └── products/
 │         ├── ProductList.jsx → Displays all products.
 │         ├── ViewProduct.jsx → Single product detail page.
 │         └── productSlice.js → Redux productslice for product page.
 │
 ├── pages/
 │    → (Home, About, etc.)
 │
 └── router/
      └── Router.jsx →  React Router configuration.
