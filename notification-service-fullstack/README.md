# Notification Service — Full-Stack Project

A beginner-friendly full-stack notification management application.

## Tech stack
- **Backend:** Java 17+, Spring Boot 3.5.7, Spring Web, Spring Data JPA, Bean Validation
- **Database:** H2 file database (data persists locally)
- **Frontend:** React 18, Vite, plain CSS
- **API:** REST

## Features
- Create notifications
- View all notifications
- Filter by status and notification type
- Search notifications
- Mark a notification as read / unread
- Delete a notification
- Dashboard counts for total, unread, read and archived notifications
- Responsive UI with sample notifications on first startup

## Requirements
- JDK 17 or later
- Maven 3.6.3 or later
- Node.js 18 or later and npm

## Run the backend

Open a terminal in `backend`:

```bash
mvn spring-boot:run
```

Backend URL: `http://localhost:8080`

H2 console: `http://localhost:8080/h2-console`
- JDBC URL: `jdbc:h2:file:./data/notificationdb`
- Username: `sa`
- Password: leave blank

## Run the frontend

Open another terminal in `frontend`:

```bash
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

The Vite development server proxies `/api` requests to the Spring Boot backend.

## Main API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/notifications` | List notifications; optional `status`, `type`, `search` query params |
| GET | `/api/notifications/{id}` | Get one notification |
| POST | `/api/notifications` | Create a notification |
| PATCH | `/api/notifications/{id}/read` | Mark as read |
| PATCH | `/api/notifications/{id}/unread` | Mark as unread |
| PATCH | `/api/notifications/{id}/archive` | Archive |
| DELETE | `/api/notifications/{id}` | Delete |
| GET | `/api/notifications/stats` | Dashboard statistics |

### Example POST body

```json
{
  "title": "Assignment deadline",
  "message": "Submit the assignment before 5 PM.",
  "type": "REMINDER",
  "recipient": "darshan@example.com"
}
```

Allowed types: `INFO`, `SUCCESS`, `WARNING`, `ERROR`, `REMINDER`.

Notification statuses: `UNREAD`, `READ`, `ARCHIVED`.

## Project structure

```text
notification-service-fullstack/
├── backend/
│   ├── pom.xml
│   └── src/main/
│       ├── java/com/example/notification/
│       │   ├── NotificationServiceApplication.java
│       │   ├── config/
│       │   ├── controller/
│       │   ├── dto/
│       │   ├── model/
│       │   ├── repository/
│       │   └── service/
│       └── resources/application.properties
└── frontend/
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── components/
        ├── App.jsx
        ├── api.js
        ├── main.jsx
        └── styles.css
```

## Notes
- This is a local development project, not a production notification delivery platform. It stores notification records; it does not send real email, SMS, or push messages.
- For production, add authentication/authorization, rate limiting, pagination, audit logging, database migrations, and a real delivery provider/queue.
