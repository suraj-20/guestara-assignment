# 🍽️ Menu Management API (Node.js + Express + MongoDB)

This project is a **menu management backend** built with Node.js, Express, and MongoDB.  
It supports managing **categories**, **subcategories**, and **items**, each with full CRUD operations and item search by name.

---

## 🚀 Features

- Create / Edit / Get:
  - Categories
  - Subcategories (under categories)
  - Items (under categories or subcategories)
- Search items by name
- Inherit tax details from parent category or subcategory
- Automatic calculation of item total amount (`baseAmount - discount`)
- REST API endpoints, Postman-ready
- Well-structured controllers and models using Mongoose
- Inline comments for clarity

---

## 🧰 Tech Stack

- **Backend**: Node.js, Express.js  
- **Database**: MongoDB (via Mongoose)  
- **Environment Variables**: dotenv

---

## ⚙️ Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/suraj-20/guestara-assignment.git
cd guestara-assignment
