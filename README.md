# 🏦 MyFinBank - Microservices Banking Application

## 📌 Project Overview

MyFinBank is a Microservices-Based Banking Application developed using Spring Boot, Spring Cloud, Eureka Server, API Gateway, MySQL, HTML, CSS, and JavaScript.

The application enables customers to perform banking operations online without visiting the bank and allows administrators to manage customers, loans, and support requests.

---

## 🚀 Features

### 👤 Customer Module

* Customer Registration
* Customer Login
* View Profile
* Deposit Money
* Withdraw Money
* Fund Transfer
* Fixed Deposit
* Recurring Deposit
* Apply for Loan
* EMI Calculation
* View Notifications
* Chat with Admin

### 👨‍💼 Admin Module

* Admin Registration
* Admin Login
* View Customers
* Activate Customer
* Deactivate Customer
* Approve Loan
* Reject Loan
* View Customer Details
* Chat with Customers

### 🔔 Notification Module

* Transaction Notifications
* Loan Status Notifications
* Customer Alerts

### 💬 Chat Module

* Real-time Customer ↔ Admin Communication
* Chat History Storage
* Customer-wise Conversation Tracking

---

## 🏗️ Architecture

Frontend (HTML/CSS/JS)
↓
API Gateway (Port 9090)
↓
-

| Customer Service              |
| Admin Service                 |
| Notification Service          |
---------------------------------

```
    ↓
```

MySQL Database

Service Discovery:
Eureka Server (Port 8761)

---

## 🛠️ Technologies Used

### Backend

* Java 17
* Spring Boot
* Spring Data JPA
* Hibernate
* Spring Cloud Gateway
* Eureka Server
* Maven

### Frontend

* HTML5
* CSS3
* JavaScript
* Fetch API

### Database

* MySQL

### Tools

* Git
* GitHub
* VS Code
* Eclipse STS
* MySQL Workbench
* Postman

---

## 📂 Microservices

### Eureka Server

Port: 8761

Responsibilities:

* Service Discovery
* Service Registration

### API Gateway

Port: 9090

Responsibilities:

* Single Entry Point
* Request Routing
* CORS Configuration

### Customer Service

Responsibilities:

* Registration
* Login
* Account Operations
* Deposits
* Withdrawals
* Transfers
* Loan Applications
* Chat Module

### Admin Service

Responsibilities:

* Customer Management
* Loan Approval
* Loan Rejection
* Chat Support

### Notification Service

Responsibilities:

* Notification Management
* Customer Alerts

---

## 🗄️ Database Tables

* customer
* account
* transaction
* loan
* notification
* chat
* fixed_deposit
* recurring_deposit
* admin

---

## 🔄 Project Flow

### Customer Registration

Customer → API Gateway → Customer Service → MySQL

### Customer Login

Customer → API Gateway → Customer Service → Database Verification

### Banking Transactions

Customer → API Gateway → Customer Service → Account Update → Transaction Entry

### Loan Process

Customer Applies Loan → Loan Table → Admin Approval/Rejection → Notification

### Chat Module

Customer Sends Message → Chat Table → Admin View

Admin Reply → Chat Table → Customer View

---

## ⚠️ Exception Handling

Global Exception Handling is implemented using:

@RestControllerAdvice

Benefits:

* Centralized Error Handling
* Clean Controller Code
* Consistent API Responses

---

## 👨‍💻 Author

Varun Raj

Microservices Banking Project developed as part of Spring Boot Microservices learning and implementation.

---

## ⭐ Future Enhancements

* JWT Authentication
* Spring Security
* Email Notifications
* Docker Deployment
* Kubernetes Deployment
* Real-Time WebSocket Chat
* Cloud Deployment (AWS)
