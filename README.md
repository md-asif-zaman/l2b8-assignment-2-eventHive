# 🎟️ EventHive – Event Management & Booking API

EventHive is a RESTful Event Management and Booking application built with **Node.js, Express.js, TypeScript, and PostgreSQL**. It provides a platform where organizers can create and manage events, while attendees can explore events, book tickets, and manage their bookings.

The application includes JWT-based authentication, role-based authorization, transactional booking operations, and event seat management.

## 🌐 Live Deployment

- **Live Application:** https://l2b8-assignment-2-event-hive.vercel.app/
- **GitHub Repository:** https://github.com/md-asif-zaman/l2b8-assignment-2-eventHive

## 🎥 Interview / Project Demonstration Videos

- **Video 1:** https://drive.google.com/file/d/1q-Wo1F_e6VTe2Oyd1vrNtgVdLBypJtqp/view
- **Video 2:** https://drive.google.com/file/d/1MLuidJaIuDXM1FMwL8cRHPox6uNSU13j/view

---

## ✨ Key Features

### Authentication & Authorization

- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based authentication.
- Role-based access control.
- Two user roles: `organizer` and `attendee`.

### Event Management

- Organizers can create events.
- Retrieve all available events.
- Retrieve individual event details.
- Update event information.
- Delete events.
- Automatic available seat initialization.
- Prevent event deletion when confirmed bookings exist.

### Booking Management

- Attendees can book event tickets.
- Organizers can also book other organizers' events.
- Retrieve personal booking history.
- Cancel existing bookings.
- Automatic ticket price calculation.
- Automatic seat availability updates.
- PostgreSQL transactions for booking operations.

---

## 🛠️ Technology Stack

| Technology    | Purpose                       |
| ------------- | ----------------------------- |
| Node.js       | JavaScript runtime            |
| Express.js 5  | Backend framework             |
| TypeScript    | Type safety                   |
| PostgreSQL    | Relational database           |
| pg            | PostgreSQL client             |
| JWT           | Authentication                |
| bcryptjs      | Password hashing              |
| dotenv        | Environment configuration     |
| cookie-parser | Cookie parsing                |
| CORS          | Cross-origin resource sharing |
| tsx           | Development server            |
| tsup          | TypeScript build tool         |

---

## 📁 Project Structure

```text
l2b8-assignment-2-eventHive/
│
├── src/
│   ├── config/
│   │   ├── db.ts
│   │   └── env.ts
│   │
│   ├── middleware/
│   │   ├── AppError.ts
│   │   ├── auth.middleware.ts
│   │   └── error.middleware.ts
│   │
│   ├── modules/
│   │   ├── auth/
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.interface.ts
│   │   │   ├── auth.route.ts
│   │   │   └── auth.service.ts
│   │   │
│   │   ├── event/
│   │   │   ├── event.controller.ts
│   │   │   ├── event.interface.ts
│   │   │   ├── event.route.ts
│   │   │   └── event.service.ts
│   │   │
│   │   └── booking/
│   │       ├── booking.controller.ts
│   │       ├── booking.interface.ts
│   │       ├── booking.route.ts
│   │       └── booking.service.ts
│   │
│   ├── types/
│   ├── utils/
│   ├── app.ts
│   └── server.ts
│
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
├── tsup.config.ts
└── README.md
```

---

## ⚙️ Installation & Setup

### Prerequisites

Make sure you have installed:

- Node.js (LTS version)
- npm
- PostgreSQL
- Git

### 1. Clone the repository

```bash
git clone https://github.com/md-asif-zaman/l2b8-assignment-2-eventHive.git
```

### 2. Navigate to the project directory

```bash
cd l2b8-assignment-2-eventHive
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory.

Copy the example configuration:

```bash
cp .env.example .env
```

For Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Update the environment variables with your own credentials.

### 5. Run the development server

```bash
npm run dev
```

The development server will start using `tsx`.

### 6. Build for production

```bash
npm run build
```

### 7. Start the production server

```bash
npm start
```

---

## 🔐 Environment Variables

Create a `.env.example` file with the following configuration:

```env
DATABASE_URL="your_database_url"

PORT=5000

JWT_SECRET="your_jwt_secret"

JWT_EXPIRES_IN="7d"
```

| Variable         | Description                  |
| ---------------- | ---------------------------- |
| `DATABASE_URL`   | PostgreSQL connection string |
| `PORT`           | Backend server port          |
| `JWT_SECRET`     | Secret key for JWT signing   |
| `JWT_EXPIRES_IN` | JWT expiration duration      |

**Example PostgreSQL connection string:**

```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/eventhive"
```

**Important:** Never commit your actual `.env` file or database credentials to GitHub.

---

# 📡 API Documentation

## Base URL

**Production API Base URL:**

```text
https://l2b8-assignment-2-event-hive.vercel.app/api/v1
```

All API endpoints below use this production base URL.

### Authentication

Protected endpoints require a JWT access token in the request header.

```http
Authorization: Bearer YOUR_ACCESS_TOKEN
```

Supported roles:

- `organizer`
- `attendee`

---

## 1. Authentication APIs

### 1.1 Register a New User

**Endpoint:**

```http
POST https://l2b8-assignment-2-event-hive.vercel.app/api/v1/auth/signup
```

**Access:** Public

**Request Body:**

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "12345678",
  "role": "attendee"
}
```

**Available Roles:**

- `organizer`
- `attendee`

If the role is not provided, the default role is `attendee`.

**Success Response:** `201 Created`

```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "attendee"
  }
}
```

### 1.2 Login User

**Endpoint:**

```http
POST https://l2b8-assignment-2-event-hive.vercel.app/api/v1/auth/login
```

**Access:** Public

**Request Body:**

```json
{
  "email": "john@example.com",
  "password": "12345678"
}
```

**Success Response:** `200 OK`

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "YOUR_JWT_ACCESS_TOKEN",
    "user": {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "role": "attendee"
    }
  }
}
```

Use the returned token to access protected endpoints.

---

## 2. Event Management APIs

### 2.1 Create a New Event

**Endpoint:**

```http
POST https://l2b8-assignment-2-event-hive.vercel.app/api/v1/events
```

**Access:** Organizer only

**Headers:**

```http
Authorization: Bearer YOUR_ACCESS_TOKEN
Content-Type: application/json
```

**Request Body:**

```json
{
  "title": "Tech Conference 2026",
  "description": "A technology conference for developers.",
  "category": "tech",
  "date": "2027-01-15T10:00:00Z",
  "location": "Dhaka, Bangladesh",
  "total_seats": 100,
  "price": 500
}
```

**Available Categories:**

- `tech`
- `music`
- `workshop`

**Success Response:** `201 Created`

```json
{
  "success": true,
  "message": "Event created successfully",
  "data": {
    "id": 1,
    "title": "Tech Conference 2026",
    "description": "A technology conference for developers.",
    "category": "tech",
    "date": "2027-01-15T10:00:00Z",
    "location": "Dhaka, Bangladesh",
    "total_seats": 100,
    "available_seats": 100,
    "price": "500.00",
    "organizer_id": 1
  }
}
```

### 2.2 Get All Events

**Endpoint:**

```http
GET https://l2b8-assignment-2-event-hive.vercel.app/api/v1/events
```

**Access:** Public

**Success Response:** `200 OK`

```json
{
  "success": true,
  "message": "Events retrieved successfully",
  "data": [
    {
      "id": 1,
      "title": "Tech Conference 2026",
      "description": "A technology conference for developers.",
      "category": "tech",
      "date": "2027-01-15T10:00:00Z",
      "location": "Dhaka, Bangladesh",
      "total_seats": 100,
      "available_seats": 100,
      "price": "500.00",
      "organizer_id": 1
    }
  ]
}
```

### 2.3 Get Single Event

**Endpoint:**

```http
GET https://l2b8-assignment-2-event-hive.vercel.app/api/v1/events/:id
```

**Access:** Public

**Example:**

```http
GET https://l2b8-assignment-2-event-hive.vercel.app/api/v1/events/1
```

**Success Response:** `200 OK`

```json
{
  "success": true,
  "message": "Event retrieved successfully",
  "data": {
    "id": 1,
    "title": "Tech Conference 2026",
    "category": "tech",
    "location": "Dhaka, Bangladesh",
    "total_seats": 100,
    "available_seats": 90,
    "price": "500.00",
    "organizer": {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com"
    }
  }
}
```

### 2.4 Update Event

**Endpoint:**

```http
PATCH https://l2b8-assignment-2-event-hive.vercel.app/api/v1/events/:id
```

**Access:** Organizer only

**Headers:**

```http
Authorization: Bearer YOUR_ACCESS_TOKEN
Content-Type: application/json
```

**Request Body:**

All fields are optional. Send only the fields you want to update.

```json
{
  "title": "Updated Tech Conference",
  "description": "Updated event description.",
  "category": "tech",
  "date": "2027-02-15T10:00:00Z",
  "location": "Dhaka, Bangladesh",
  "total_seats": 150,
  "price": 700
}
```

**Success Response:** `200 OK`

```json
{
  "success": true,
  "message": "Event updated successfully",
  "data": {
    "id": 1,
    "title": "Updated Tech Conference",
    "total_seats": 150,
    "price": "700.00"
  }
}
```

### 2.5 Delete Event

**Endpoint:**

```http
DELETE https://l2b8-assignment-2-event-hive.vercel.app/api/v1/events/:id
```

**Access:** Organizer only (event owner)

**Headers:**

```http
Authorization: Bearer YOUR_ACCESS_TOKEN
```

**Example:**

```http
DELETE https://l2b8-assignment-2-event-hive.vercel.app/api/v1/events/1
```

**Success Response:** `200 OK`

```json
{
  "success": true,
  "message": "Event deleted successfully",
  "data": null
}
```

---

## 3. Booking Management APIs

### 3.1 Create a Booking

**Endpoint:**

```http
POST https://l2b8-assignment-2-event-hive.vercel.app/api/v1/bookings
```

**Access:** Authenticated attendee or organizer

**Headers:**

```http
Authorization: Bearer YOUR_ACCESS_TOKEN
Content-Type: application/json
```

**Request Body:**

```json
{
  "event_id": 1,
  "tickets_booked": 2
}
```

**Success Response:** `201 Created`

```json
{
  "success": true,
  "message": "Tickets booked successfully",
  "data": {
    "id": 1,
    "event_id": 1,
    "attendee_id": 2,
    "tickets_booked": 2,
    "total_price": "1000.00",
    "status": "confirmed"
  }
}
```

**Booking Validations:**

- The event must exist.
- Users cannot book their own events.
- The event date must be in the future.
- Requested tickets cannot exceed available seats.
- The total price is calculated automatically.

### 3.2 Get User Bookings

**Endpoint:**

```http
GET https://l2b8-assignment-2-event-hive.vercel.app/api/v1/bookings
```

**Access:** Authenticated attendee or organizer

**Headers:**

```http
Authorization: Bearer YOUR_ACCESS_TOKEN
```

**Success Response:** `201 Created`

```json
{
  "success": true,
  "message": "Bookings retrieved successfully",
  "data": [
    {
      "id": 1,
      "event": {
        "id": 1,
        "title": "Tech Conference 2026",
        "date": "2027-01-15T10:00:00Z",
        "location": "Dhaka, Bangladesh"
      },
      "tickets_booked": 2,
      "total_price": "1000.00",
      "status": "confirmed",
      "created_at": "2026-12-01T10:00:00Z"
    }
  ]
}
```

### 3.3 Cancel a Booking

**Endpoint:**

```http
PATCH https://l2b8-assignment-2-event-hive.vercel.app/api/v1/bookings/:id/cancel
```

**Access:** Authenticated booking owner

**Headers:**

```http
Authorization: Bearer YOUR_ACCESS_TOKEN
```

**Example:**

```http
PATCH https://l2b8-assignment-2-event-hive.vercel.app/api/v1/bookings/1/cancel
```

**Success Response:** `201 Created`

```json
{
  "success": true,
  "message": "Booking cancelled successfully",
  "data": {
    "id": 1,
    "event_id": 1,
    "attendee_id": 2,
    "tickets_booked": 2,
    "total_price": "1000.00",
    "status": "cancelled"
  }
}
```

**Cancellation Validations:**

- The booking must exist.
- Only the booking owner can cancel it.
- Already cancelled bookings cannot be cancelled again.
- Bookings cannot be cancelled after the event date.

---

## 📋 API Endpoint Summary

| Method | Endpoint                      | Access        |
| ------ | ----------------------------- | ------------- |
| POST   | `/api/v1/auth/signup`         | Public        |
| POST   | `/api/v1/auth/login`          | Public        |
| POST   | `/api/v1/events`              | Organizer     |
| GET    | `/api/v1/events`              | Public        |
| GET    | `/api/v1/events/:id`          | Public        |
| PATCH  | `/api/v1/events/:id`          | Organizer     |
| DELETE | `/api/v1/events/:id`          | Organizer     |
| POST   | `/api/v1/bookings`            | Authenticated |
| GET    | `/api/v1/bookings`            | Authenticated |
| PATCH  | `/api/v1/bookings/:id/cancel` | Authenticated |

---

## 🔒 Authentication & Security

- Passwords are hashed using bcrypt before storing them in the database.
- JWT tokens are generated after successful login.
- Protected routes validate JWT tokens.
- Role-based middleware restricts access to specific operations.
- Event deletion checks event ownership.
- Booking cancellation checks booking ownership.
- Database transactions are used for booking and cancellation operations.

---

## 🗄️ Database

EventHive uses PostgreSQL as its relational database.

The main database tables are:

- `users` – Stores user information, credentials, and roles.
- `events` – Stores event details, ticket prices, and seat information.
- `bookings` – Stores booking information and ticket status.

Relationships:

- A user can organize multiple events.
- An event belongs to an organizer.
- A user can create multiple bookings.
- A booking belongs to an event and an attendee.

---

## 🧪 Testing

You can test the API endpoints using:

- Postman
- Thunder Client
- cURL

For protected endpoints, first log in and copy the JWT token. Then include it in the Authorization header.

---

## 👨‍💻 Author

**Asif Zaman**

- GitHub: https://github.com/md-asif-zaman
- Repository: https://github.com/md-asif-zaman/l2b8-assignment-2-eventHive

---

⭐ If you find this project useful, consider giving the repository a star!
