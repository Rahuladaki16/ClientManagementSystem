# Client Management System

A full-stack Client Management System built using **React, Spring Boot, and MySQL**. This application helps manage client information through a simple dashboard and user-friendly interface.

## Project Overview

The Client Management System allows users to create, view, update, search, and delete client records. It also provides a dashboard displaying client statistics and status information.

## Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- HTML5 and CSS3
- Axios
- React Router DOM
- Lucide React

### Backend
- Java
- Spring Boot
- Spring Data JPA
- Hibernate
- Maven
- REST APIs

### Database
- MySQL

## Features

- Dashboard with client statistics
- Add new clients
- View all clients
- Edit existing client details
- Delete client records
- Search clients by name, email, company, or phone
- Pagination with 10 records per page
- Client status management (Active, Pending, Inactive)
- Form validation for name, email, and mobile number
- Duplicate email prevention
- MySQL database integration
- REST API integration between frontend and backend

## Project Structure

```text
ClientManagementSystem/
│
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       └── resources/
│   └── pom.xml
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## Database Setup

1. Install and start MySQL.
2. Create the database:

```sql
CREATE DATABASE client_management;
```

3. Configure your database connection in:

`backend/src/main/resources/application.properties`

Use environment variables for credentials:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/client_management
spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
server.port=8080
```

4. Set your database credentials in PowerShell before starting the backend:

```powershell
$env:DB_USERNAME="root"
$env:DB_PASSWORD="your_mysql_password"
```

Replace the example password with your own local MySQL password.

## How to Run the Project

### 1. Clone the Repository

```bash
git clone https://github.com/Rahuladaki16/ClientManagementSystem.git
```

### 2. Start the Backend

Open a terminal:

```powershell
cd ClientManagementSystem/backend
```

Set your database credentials:

```powershell
$env:DB_USERNAME="root"
$env:DB_PASSWORD="your_mysql_password"
```

Run Spring Boot:

```bash
mvn spring-boot:run
```

Backend URL:

`http://localhost:8080`

### 3. Start the Frontend

Open another terminal:

```powershell
cd ClientManagementSystem/frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Frontend URL:

`http://localhost:5173`

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/clients` | Get all clients |
| GET | `/api/clients/{id}` | Get client by ID |
| POST | `/api/clients` | Create a client |
| PUT | `/api/clients/{id}` | Update a client |
| DELETE | `/api/clients/{id}` | Delete a client |

## Future Enhancements

- User authentication and authorization
- Role-based access control
- Export client records to Excel or PDF
- Advanced dashboard analytics
- Deployment to a cloud platform

## Author

**Rahul Adaki**

GitHub: [Rahuladaki16](https://github.com/Rahuladaki16)

## License

This project is available for learning and portfolio purposes.
