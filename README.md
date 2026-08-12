# 🚌 TransitGo — Transport Ticketing System

<div align="center">

![TransitGo Banner](https://img.shields.io/badge/TransitGo-Transport%20Ticketing%20System-f97316?style=for-the-badge&logo=bus&logoColor=white)

[![Firebase](https://img.shields.io/badge/Firebase-9.23.0-FFCA28?style=flat-square&logo=firebase&logoColor=black)](https://firebase.google.com)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

**A complete web-based transport ticketing and management system built for Rwanda's modern transit network.**

[🌐 Live Demo](https://transitgo-6f16f.web.app) • [📖 Documentation](#documentation) • [🚀 Getting Started](#getting-started) • [📸 Screenshots](#screenshots)

</div>

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Database Design](#database-design)
- [User Roles](#user-roles)
- [Screenshots](#screenshots)
- [Demo Credentials](#demo-credentials)
- [Author](#author)

---

## 🎯 Overview

**TransitGo** is a full-stack web-based transport ticketing system designed to digitize and streamline the process of booking bus tickets in Rwanda. It eliminates the need for manual paper-based ticketing by providing a modern, real-time platform for both transport operators (admins) and travellers (passengers).

This project was developed as a **Final Year Project** for the Bachelor's degree in Information Technology, addressing the real-world problem of inefficient and paper-based transport ticketing in Rwanda's public transport sector.

### 🔑 Key Highlights

- **Role-Based Access Control** — Separate dashboards for Admins and Passengers
- **Real-Time Data** — Live seat availability and booking updates via Firebase
- **QR Code Tickets** — Instant digital ticket generation with QR code
- **Dark & Light Mode** — Full theme switching with persistent preference
- **Mobile Responsive** — Works seamlessly on phones, tablets, and desktops
- **Offline Support** — Firebase persistence for offline data access

---

## ✨ Features

### 👨‍💼 Admin Features
| Feature | Description |
|---|---|
| 📊 Dashboard Analytics | Real-time stats — bookings, revenue, vehicles, schedules |
| 🗺️ Route Management | Add, edit, delete and manage transport routes |
| 🚌 Vehicle Management | Manage fleet — buses, minibuses, taxis |
| 🕒 Schedule Management | Create daily/weekly schedules with seat tracking |
| 🎫 Booking Management | View, update, cancel all passenger bookings |
| 👥 User Management | View and manage all registered users |
| 💳 Payment Tracking | Track payments — cash, mobile money, card |
| ⬇️ CSV Export | Export booking records to spreadsheet |

### 🧑 Passenger Features
| Feature | Description |
|---|---|
| 🔍 Route Search | Search routes by origin, destination and date |
| 💺 Seat Selection | Interactive visual bus seat map |
| 🎫 Ticket Booking | Book tickets with payment method selection |
| 📱 QR Code Ticket | Digital ticket with unique code and QR |
| 🖨️ Print Ticket | Print-ready ticket layout |
| 📋 My Bookings | View, track and manage all personal bookings |
| ❌ Cancel Booking | Cancel confirmed bookings with seat restore |
| 👤 Profile Management | Update profile info and change password |

### 🎨 System-Wide Features
- ☀️ / 🌙 Dark and Light mode toggle on all pages
- 📱 Fully mobile responsive with collapsible sidebar
- 🔐 Firebase Authentication with role-based routing
- 🌐 Deployed on Firebase Hosting

---

## 🛠️ Technology Stack

### Frontend
- **HTML5** — Semantic markup and structure
- **CSS3** — Custom design system with CSS variables for theming
- **Vanilla JavaScript (ES6+)** — No frameworks, pure JS
- **Sora Font** — Google Fonts for modern typography
- **JetBrains Mono** — Monospace font for ticket codes

### Backend & Database
- **Firebase Authentication** — Secure user login and registration
- **Cloud Firestore** — NoSQL real-time database
- **Firebase Hosting** — Production deployment

### Tools & Services
- **QR Server API** — QR code generation for tickets
- **Git & GitHub** — Version control and code hosting

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────┐
│              CLIENT (Browser)               │
│                                             │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │  HTML5   │  │  CSS3    │  │    JS    │  │
│  │  Pages   │  │  Styles  │  │  Logic   │  │
│  └──────────┘  └──────────┘  └──────────┘  │
│                     │                       │
└─────────────────────┼───────────────────────┘
                       │ Firebase SDK
┌─────────────────────▼───────────────────────┐
│              FIREBASE CLOUD                 │
│                                             │
│  ┌──────────────┐  ┌──────────────────────┐ │
│  │   Firebase   │  │   Cloud Firestore    │ │
│  │     Auth     │  │    (NoSQL Database)  │ │
│  └──────────────┘  └──────────────────────┘ │
│                                             │
│  ┌──────────────────────────────────────┐   │
│  │         Firebase Hosting             │   │
│  └──────────────────────────────────────┘   │
└─────────────────────────────────────────────┘
```

---

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Edge, Safari)
- [Node.js](https://nodejs.org) installed (for running locally)
- [Git](https://git-scm.com) installed

### Installation

**1. Clone the repository**
```bash
git clone https://github.com/YOUR_USERNAME/transitgo.git
cd transitgo
```

**2. Install a local server**
```bash
npm install -g serve
```

**3. Run the project**
```bash
serve .
```

**4. Open in browser**
```
http://localhost:3000
```

**5. Seed the database (first time only)**
```
http://localhost:3000/seed.html
```
Click **"Seed All Data"** to populate routes, vehicles, schedules and demo accounts.

---

## 📁 Project Structure

```
transitgo/
│
├── index.html                    # Login & Registration page
├── seed.html                     # Database seeder (run once)
│
├── css/
│   └── style.css                 # Global styles + Dark/Light theme
│
├── js/
│   ├── firebase-config.js        # Firebase initialization & credentials
│   ├── theme.js                  # Dark/Light mode manager
│   └── utils.js                  # Shared utility functions
│
└── pages/
    ├── admin-dashboard.html      # Admin — Overview & analytics
    ├── admin-routes.html         # Admin — Route management
    ├── admin-vehicles.html       # Admin — Vehicle fleet management
    ├── admin-schedules.html      # Admin — Schedule management
    ├── admin-bookings.html       # Admin — Booking management
    ├── admin-users.html          # Admin — User management
    ├── admin-payments.html       # Admin — Payment tracking
    ├── passenger-dashboard.html  # Passenger — Home & search
    ├── passenger-book.html       # Passenger — Booking wizard
    ├── passenger-bookings.html   # Passenger — My bookings
    └── passenger-profile.html    # Passenger — Profile settings
```

---

## 🗄️ Database Design

TransitGo uses **Cloud Firestore** with 5 collections:

### Collections

```
users/
  └── {uid}
        ├── name, email, phone
        ├── role: "admin" | "passenger"
        ├── bookingCount
        └── createdAt

routes/
  └── {routeId}
        ├── name, origin, destination
        ├── distance (km), price (RWF)
        └── isActive

vehicles/
  └── {vehicleId}
        ├── plateNumber, type, model
        ├── totalSeats
        ├── assignedRouteId
        └── isActive

schedules/
  └── {scheduleId}
        ├── routeId, vehicleId
        ├── departureDate, departureTime, arrivalTime
        ├── totalSeats, availableSeats
        └── status: "scheduled" | "departed" | "arrived" | "cancelled"

bookings/
  └── {bookingId}
        ├── userId, scheduleId, routeId
        ├── passengerName, passengerPhone
        ├── seatNumbers[], totalAmount
        ├── paymentMethod, paymentStatus
        ├── ticketCode, status
        ├── travelDate, departureTime, arrivalTime
        └── bookedAt
```

---

## 👥 User Roles

### 🔐 Role-Based Access Control

```
┌─────────────────────────────────────────┐
│              LOGIN PAGE                 │
└──────────────┬──────────────────────────┘
               │
       ┌───────┴────────┐
       ▼                ▼
  ┌─────────┐      ┌──────────┐
  │  ADMIN  │      │PASSENGER │
  └────┬────┘      └────┬─────┘
       │                │
       ▼                ▼
  Admin Panel      Passenger Portal
  - Dashboard      - Dashboard
  - Routes         - Book Ticket
  - Vehicles       - My Bookings
  - Schedules      - My Profile
  - Bookings
  - Users
  - Payments
```

---

## 🖥️ Screenshots

> The system features a modern dark industrial design with amber/orange accents, and a full light mode option.

**Login Page** — Split layout with brand panel and login form

**Admin Dashboard** — Analytics, recent bookings, today's schedules, revenue by route

**Booking Wizard** — 4-step booking: Search → Seats → Payment → Ticket

**Digital Ticket** — QR code ticket with unique ticket code

---

## 🔑 Demo Credentials

| Role | Email | Password |
|---|---|---|
| 👨‍💼 Admin | admin@transitgo.rw | admin123 |
| 🧑 Passenger | user@transitgo.rw | user1234 |

> ⚠️ These are demo credentials for testing purposes only.

---

## 🌐 Live Demo

The application is deployed on Firebase Hosting:

```
🔗 https://transitgo-6f16f.web.app
```

---

## 📖 Documentation

### Key Design Decisions

| Decision | Reason |
|---|---|
| Vanilla JS (no framework) | Demonstrates core JS skills; lighter bundle |
| Firebase over MySQL/PHP | Serverless, real-time, free tier, no server management |
| Client-side sorting | Avoids Firestore composite index requirements |
| CSS Variables for theming | Instant theme switching without page reload |
| `auth.signOut()` on login page | Prevents auto-redirect from cached Firebase sessions |

### Limitations & Future Work

- 💳 Payment is simulated — future integration with **MTN MoMo API**
- 📱 Future: Native mobile app (React Native / Flutter)
- 📧 Future: Email/SMS notifications for booking confirmations
- 🗺️ Future: GPS-based live vehicle tracking
- 📊 Future: Advanced analytics and reporting dashboard

---

## 🧪 Testing

| Test Type | Status |
|---|---|
| Login / Registration flow | ✅ Tested |
| Role-based routing | ✅ Tested |
| Booking workflow (all 4 steps) | ✅ Tested |
| Seat selection & availability | ✅ Tested |
| Payment status updates | ✅ Tested |
| Booking cancellation | ✅ Tested |
| Dark / Light mode toggle | ✅ Tested |
| Mobile responsiveness | ✅ Tested |
| Browser compatibility (Chrome, Edge, Firefox) | ✅ Tested |

---

## 👨‍💻 Author

**Thomas S. Yeke**

- 📧 Email: [tyekee8@gmail.com](mailto:tyekee8@gmail.com)
- 🐙 GitHub: [@tyekee8-creator](https://github.com/tykee8-creator)

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgements

- [Firebase](https://firebase.google.com) — Backend and hosting platform
- [Google Fonts](https://fonts.google.com) — Sora and JetBrains Mono typefaces
- [QR Server](https://goqr.me/api/) — QR code generation API
- My supervisors and colleagues at the university for their guidance and support

---

<div align="center">

**Made with ❤️ in Rwanda 🇷🇼**

⭐ If you found this project helpful, please give it a star on GitHub!

</div>
