# Cyber Incident Center
### Information Security Incident Management System

## About the Project

Cyber Incident Center is a web-based application designed to manage and monitor Information Security (IS) incidents.

The system provides a centralized platform for registering, tracking, filtering and managing security incidents. It also includes user management and role-based access control to ensure that users can only perform authorized operations.

## Features

- **Incident Management:** Create, view, update and delete security incidents.
- **User Management:** Add, edit and remove system users.
- **JWT Authentication:** Secure authentication using JSON Web Tokens.
- **Role-Based Access Control:** Two roles — Manager and Analyst.
- **Incident Filtering:** Search incidents by type and date.
- **User Filtering:** Search users by name, email and role.
- **Pagination:** Display users in pages.
- **Password Security:** Password hashing using BCrypt.
- **Database Integration:** Store incidents and users using SQLite and Entity Framework Core.

## User Roles

| Role | Permissions |
|---|---|
| Manager | Full incident management and user administration |
| Analyst | View incidents, apply filters and create incidents |

## Technology Stack

- C#
- ASP.NET Core Web API
- Entity Framework Core
- SQLite
- JWT Authentication
- BCrypt
- HTML5
- CSS3
- JavaScript

## Project Architecture

The application follows a structured architecture with separate layers for controllers, models, DTOs, database access and services.

## Project Purpose

The main goal of this project is to demonstrate practical knowledge of backend development, database integration, authentication, authorization and information security principles.

## Future Improvements

- Dashboard with incident statistics
- Incident severity levels
- Incident status tracking
- Audit logs
- Email notifications
- PostgreSQL integration
- Advanced security monitoring

---

**Project:** Cyber Incident Center  
**Category:** Cybersecurity / Web Development  
**Status:** Educational Project
