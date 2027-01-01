# 🚗 Easy Riders — Car Rental Management System

![CI](https://github.com/csr-0459/Easy-Riders-Car-Rental-Application/actions/workflows/ci.yml/badge.svg)
[![Live Preview](https://img.shields.io/badge/Live%20Preview-GitHub%20Pages-f97316)](https://csr-0459.github.io/Easy-Riders-Car-Rental-Application/)

A full-stack **Car Rental Service** web application built with **Java 21, Spring Boot 3.5, Spring Security 6, Spring Data JPA (Hibernate), Thymeleaf, and H2 / MySQL**.

> **Live Interactive Preview:** [https://csr-0459.github.io/Easy-Riders-Car-Rental-Application/](https://csr-0459.github.io/Easy-Riders-Car-Rental-Application/) *(runs the frontend showcase from `/docs` using browser storage; run the Spring Boot backend locally or via Docker for full server + H2/MySQL persistence).*

Customers can register accounts, browse and filter the vehicle fleet, check real-time date availability, book cars with live price calculation, and manage their reservations. Admins have a dedicated login portal and dashboard to manage the fleet, inspect registered customers, and see **exactly which user has booked each car**.

---

## ✨ Key Features

### Customer Portal
- **Account Registration & Login** with Bean Validation, duplicate email protection, and BCrypt password hashing
- **Browse & Search Fleet** by keyword, category (SUV, Sedan, Electric, Luxury, Hatchback, Convertible), transmission, fuel type, and available date window
- **Car Details & Smart Booking** displaying specs, upcoming reserved date windows, and live total price estimation
- **Conflict-Free Reservations** preventing double-booking on overlapping dates at the service/JPA level
- **My Bookings Dashboard** to track booking references, trip dates, statuses, and cancel confirmed bookings

### Admin Portal (`/admin/login`)
- **Role-Based Access Control** restricting `/admin/**` and `/api/admin/**` exclusively to `ROLE_ADMIN`
- **Admin Dashboard** with KPI cards: Total Fleet, Available Cars, Total Bookings, Registered Customers, and Total Revenue
- **All Bookings & Renters View** showing customer name, email, phone, driving license number, booked vehicle, plate, dates, pickup hub, notes, and total amount — filterable by customer/car/reference, vehicle, and status
- **Booking Status Management** (`CONFIRMED`, `COMPLETED`, `CANCELLED`)
- **Fleet Management (CRUD)** to add, edit, pause/enable availability, or safely remove vehicles (preventing deletion when booking history exists)
- **Registered Customers Directory** with direct links to each customer's bookings

### REST API Endpoints
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `GET` | `/api/cars` | Public | Search/filter cars (supports `keyword`, `category`, `transmission`, `fuelType`, `startDate`, `endDate`) |
| `GET` | `/api/cars/{id}` | Public | Fetch single vehicle details |
| `GET` | `/api/bookings/my` | Authenticated | Fetch bookings for the signed-in user |
| `GET` | `/api/admin/bookings` | Admin only | Fetch all bookings with customer & car details (filterable by `status`, `carId`, `keyword`) |

---

## 🛠️ Tech Stack

- **Backend:** Java 21, Spring Boot 3.5.6, Spring Web MVC, Spring Security 6, Spring Data JPA, Hibernate, Jakarta Bean Validation
- **Frontend:** Thymeleaf, Spring Security Thymeleaf Extras, responsive custom CSS3, vanilla JavaScript, offline SVG car illustrations
- **Database:** H2 (persistent file-based database by default for zero-setup demos) + ready-to-use **MySQL** production profile (`application-mysql.properties`)
- **Build & Test:** Maven, JUnit 5, Spring Boot Test, MockMvc, Spring Security Test

---

## 🔑 Default Demo Credentials

Data is automatically seeded on first startup (`DataInitializer.java`):

| Role | Login Page | Email | Password |
|------|------------|-------|----------|
| **Admin** | `/admin/login` | `admin@easyriders.com` | `admin123` |
| **Customer** | `/login` | `rahul@easyriders.com` | `user123` |
| **Customer** | `/login` | `ananya@easyriders.com` | `user123` |

---

## 🚀 How to Run Locally

### Prerequisites
- JDK 21 or newer
- Maven 3.8+

### 1. Run with Default H2 Database (Zero Setup)
```bash
mvn spring-boot:run
```
Open your browser at **http://localhost:8080**

- Customer login: `http://localhost:8080/login`
- Admin login: `http://localhost:8080/admin/login`
- H2 Console (Admin login required): `http://localhost:8080/h2-console`  
  - JDBC URL: `jdbc:h2:file:./data/easyriders`
  - Username: `sa` | Password: *(blank)*

### 2. Run with MySQL (Production Profile)
Optional SQL scripts for schema and fleet setup are maintained under [`database/`](database/README.md):
```bash
mysql -u root -p < database/schema-mysql.sql
mysql -u root -p < database/sample-data-mysql.sql
```
Configure your credentials using environment variables (see `.env.example`) or `src/main/resources/application-mysql.properties`:
```bash
mvn spring-boot:run -Dspring-boot.run.arguments="--spring.profiles.active=mysql"
```

### 3. Deploy the Real Spring Boot Backend with Docker
GitHub Pages only serves static files (`docs/`), so to host the live Java + Spring Boot server with a real database, deploy the included `Dockerfile` on **Render**, **Railway**, or **Koyeb**:
```bash
docker build -t easy-riders .
docker run -p 8080:8080 easy-riders
```

### 4. Run Automated Tests
```bash
mvn test
```

---

## 🏗️ Project Architecture

```text
.github/workflows/ci.yml   # Automated GitHub Actions build & test CI
Dockerfile                 # Multi-stage build for cloud deployment (Render/Railway/Koyeb)
docs/                      # Interactive GitHub Pages preview (set Pages source to /docs)
database/
├── README.md              # Database setup & maintenance guide (H2 & MySQL)
├── schema-mysql.sql       # Version-controlled MySQL DDL schema
└── sample-data-mysql.sql  # Sample fleet seed script
src/main/java/com/easyriders/
├── config/          # Spring Security RBAC & startup data seeding
├── controller/      # MVC controllers (Home, Auth, Booking, Admin)
│   └── api/         # JSON REST endpoints (/api/**)
├── dto/             # Validated form DTOs & API response records
├── entity/          # JPA entities (User, Car, Booking) & enums
├── exception/       # Custom exceptions & global MVC/API handler
├── repository/      # Spring Data JPA repositories & JPQL queries
└── service/         # Business logic, overlap checks, price calculation
```

---

## 📄 Resume Bullet Points (Copy & Customize)

- Developed **Easy Riders**, a full-stack Car Rental Management System using **Java 21, Spring Boot 3.5, Spring Security 6, Spring Data JPA/Hibernate, Thymeleaf, and H2/MySQL** following a clean layered MVC architecture.
- Implemented **role-based authentication and authorization (`USER`, `ADMIN`)** with BCrypt password hashing, dedicated customer and admin login portals, CSRF protection, and validated customer registration.
- Engineered **conflict-free car booking logic** using transactional JPQL date-overlap queries and automated inclusive rental-day pricing, preventing double bookings across overlapping date ranges.
- Built an **Admin Operations Dashboard** featuring live fleet/revenue KPIs, vehicle CRUD, status management, and filterable booking reports showing customer contact and license details per booked vehicle.
- Exposed **RESTful JSON endpoints** (`/api/cars`, `/api/bookings/my`, `/api/admin/bookings`) and verified critical security and booking flows with **JUnit 5, MockMvc, and Spring Security Test** integration tests.
