# Incident Tracker – Full Stack Assignment

## Overview
Incident Tracker is a small full-stack web application that allows engineers to create, browse, search, filter, and manage production incidents. The application demonstrates backend API design, server-side pagination, database querying, and a clean frontend user experience.

## Tech Stack

### Backend
- Java 17
- Spring Boot
- Spring Data JPA
- MySQL
- Hibernate

### Frontend
- React
- React Router
- Axios

## Features Implemented
- Create incidents with validation
- Fetch incidents from database
- Server-side pagination
- Server-side search, filtering, and sorting
- View incident details
- Update incident status, owner, and summary
- Seed database with ~200 sample records
- Responsive UI with loading states

## Setup & Run Instructions

### Prerequisites
- Java 17+
- Maven
- Node.js (v16+ recommended)
- MySQL

### Database Setup
```sql
CREATE DATABASE incident_tracker;
```

Update `application.yml` with database credentials.

### Run Backend
```bash
cd backend
mvn clean spring-boot:run
```

Backend runs at http://localhost:8080

### Run Frontend
```bash
cd frontend
npm install
npm start
```

Frontend runs at http://localhost:3000

## API Overview

### Create Incident
POST /api/incidents

### Get Incidents
GET /api/incidents?page=0&size=10&search=api&status=OPEN&severity=SEV1&sortBy=createdAt&order=desc

### Get Incident by ID
GET /api/incidents/{id}

### Update Incident
PATCH /api/incidents/{id}

## Design Decisions & Tradeoffs
- Server-side pagination for scalability
- REST APIs for simplicity
- JPA Specifications for safe dynamic queries
- MySQL for ease of setup

## Improvements With More Time
- Authentication & authorization
- Cursor-based pagination
- Caching
- Better error handling
- Automated tests
- Docker support
