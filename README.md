# Mini eCommerce – Full-Stack Project

This is a mini eCommerce system built using **React (Vite)**, **Node.js (Express)**, **MySQL**, and **Docker Compose**.  
It includes basic product management with authentication, protected routes, and CRUD APIs.

---

##  Features

### Backend (Node.js + Express)
- Admin login with JWT authentication  
- Protected routes (verify token middleware)  
- CRUD operations for products  
- MySQL database connection  
- Dockerized backend service

### Frontend (React + Vite)
- Admin login page  
- Product list page  
- Add new product page  
- Cancel button for navigation  
- Protected frontend routes  
- Connected to backend API using axios  
- Dockerized frontend service

### Database (MySQL)
- Runs in Docker container  
- Stores admin and product information  
- Connected automatically via docker compose network

### Docker
- **docker-compose.yml** included  
- Runs 3 services:
  - frontend
  - backend
  - mysql database  
- All services networked inside Docker
- Automatic restart and environment variables supported