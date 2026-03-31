# 📚 Library Management System

A **frontend-based Library Management System** built using **React (Vite)** and **Tailwind CSS**, designed to simulate real-world library operations including book management, transactions, and role-based access control.

---

## 🚀 Project Overview

This application demonstrates a complete workflow of a library system including:

* Book management
* Membership handling
* Transaction processing (Issue / Return / Fine)
* Role-based access control (Admin / User)

The system is implemented entirely on the frontend using **localStorage as a simulated database**, making it lightweight and easy to run without backend dependencies.

---

## 🛠️ Tech Stack

* **React (Vite)**
* **JavaScript**
* **Tailwind CSS**
* **localStorage (for data persistence)**

---

## ✨ Features

### 🔐 Authentication & Roles

* Login system with masked password input
* Predefined users (Admin & User)
* Role-based access:

  * **Admin** → Maintenance + Transactions + Reports
  * **User** → Transactions + Reports only

---

### 🧭 Navigation

* Dashboard-based navigation
* Module-wise separation:

  * Maintenance
  * Transactions
  * Reports
* Chat link available on all pages (UI only as per requirement)

---

### 🧱 Maintenance Module (Admin Only)

#### 📘 Add Book

* Add books with:

  * Book Name
  * Author Name
  * Category
  * Serial Number (unique)
* All fields mandatory with validation

#### ✏️ Update Book

* Fetch book using Serial Number
* Update book details with validation

#### 👤 User Management

* Create new users
* Update existing users
* Assign roles (Admin/User)

#### 🪪 Add Membership

* Add membership with duration:

  * 6 months (default)
  * 1 year
  * 2 years

#### 🔄 Update Membership

* Fetch membership using ID
* Extend or cancel membership

---

### 🔄 Transactions Module

#### 🔍 Book Availability

* Search books by name/author
* At least one field required
* Results displayed in table with radio selection

#### 📕 Issue Book

* Book name required
* Author auto-filled (non-editable)
* Issue date cannot be earlier than today
* Return date auto-set (15 days max)
* Validations enforced

#### 📗 Return Book

* Requires book name and serial number
* Auto-filled fields (author, issue date)
* Redirects to Fine Payment

#### 💰 Fine Payment

* Fine calculated at **₹10 per day**
* Fine must be marked as paid (if applicable)
* Transaction completes only after validation

---

### 📊 Reports Module

* Displays available books
* Table format with radio selection (single selectable)

---

### ⚠️ Validation Rules

* All mandatory fields strictly validated
* Inline error messages displayed
* No empty form submissions allowed
* Radio → single selection
* Checkbox → boolean logic

---
## 📸 Screenshots

![Dashboard](./screenshots/dashboard-admin.png)
![Maintenance](./screenshots/maintenance-module.png)
![Issue Book](./screenshots/issue-book-form.png)
![User Management](./screenshots/user-management-form.png)
![Reports](./screenshots/reports-book-availability.png)

---

## 📁 Project Structure

```plaintext
src/
├── components/
│   ├── layout/
│   │   └── Navbar.jsx
│   ├── ui/
│   │   ├── Input.jsx
│   │   ├── Select.jsx
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   ├── Field.jsx
│   │   ├── ErrorMessage.jsx
│   │   └── Badge.jsx
│
├── pages/
│   ├── Login.jsx
│   ├── Dashboard.jsx
│   ├── Reports.jsx
│   ├── Maintenance/
│   │   ├── index.jsx
│   │   ├── AddBook.jsx
│   │   ├── UpdateBook.jsx
│   │   ├── UserManagement.jsx
│   │   ├── AddMembership.jsx
│   │   └── UpdateMembership.jsx
│   │
│   ├── Transactions/
│   │   ├── index.jsx
│   │   ├── BookSearch.jsx
│   │   ├── IssueBook.jsx
│   │   ├── ReturnBook.jsx
│   │   └── FinePayment.jsx
│
├── utils/
│   ├── localStorage.js
│   ├── dateUtils.js
│
├── constants/
│   └── defaults.js
│
├── App.jsx
├── main.jsx
└── index.css
```

---

## ⚙️ Setup & Run

```bash
npm install
npm run dev
```

---

## 🔐 Environment Variables

This project **does not require any environment variables**.

* No external APIs are used
* No backend integration
* All data is handled locally using browser `localStorage`

---

## 📌 Assumptions

* The application is implemented as a **frontend-only system** using React, with browser `localStorage` acting as a simulated database (no backend or APIs involved).
* **Authentication is simulated** using predefined users stored in localStorage; no encryption, sessions, or real authentication mechanisms are implemented.
* **User creation is admin-controlled**, meaning new users can only be added or updated through the User Management module (no public signup).
* Each book represents a **single unique copy identified by a serial number**, and multiple copies of the same title are not handled.
* All data (books, users, memberships, transactions) is stored in **localStorage**, and will reset if browser storage is cleared.
* A **basic role-based access system** is implemented with two roles: Admin (full access) and User (restricted access), enforced entirely on the frontend.
* **Fine calculation is simplified** to a fixed rate of ₹10 per day, without advanced rules such as grace periods or exceptions.
* **Form validations are handled on the client side only**, with no server-side validation.
* Book selection and transaction flow are **manually handled via UI inputs**, without advanced linking between search, issue, and return.
* The system assumes a **single-user environment** with no concurrency handling.
* **Default users and books are preloaded** to demonstrate system functionality.

---

## 🚀 Future Improvements

* Integrate a backend (Node.js / Express / Database) for persistent storage
* Implement secure authentication (JWT / OAuth)
* Support multiple copies of the same book with unique identifiers
* Improve transaction flow linking (search → issue → return automation)
* Enhance fine calculation logic (grace period, configurable rules)
* Add advanced filtering, pagination, and search capabilities
* Implement proper route protection and access control at routing level

---

## 📄 Approach

* Modular component-based architecture
* Separation of concerns (UI, logic, utilities)
* Role-based rendering for access control
* CRUD operations simulated using localStorage
* Form validations implemented at component level

---

## 👨‍💻 Author

**Anirudh Negi**
