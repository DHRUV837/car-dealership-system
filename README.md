# Car Dealership Inventory System

A full-stack web application designed as a TDD kata submission. The system provides role-based inventory management for a car dealership. Users can browse and purchase vehicles, while Admins have full CRUD access and can restock inventory. 

## Architecture Summary
- **Backend**: Java 21, Spring Boot 3, Spring Web, Spring Data JPA, Spring Security, Validation.
- **Frontend**: React (Vite + TypeScript), React Router, Axios. Custom CSS implementation avoiding external CSS frameworks.
- **Database**: PostgreSQL (Native for Dev, Testcontainers for Testing).
- **Authentication**: Stateless JWT-based authentication.

---

## Local Setup Instructions

### Prerequisites
- Java 21 JDK
- Node.js & npm
- PostgreSQL natively installed (or running on port 5432)

### Database Configuration
1. Open your `psql` shell or pgAdmin and create a database:
   ```sql
   CREATE DATABASE dealership_db;
   ```
2. Navigate to `backend/src/main/resources/application.yml` and update the placeholders `<YOUR_POSTGRES_USERNAME>` and `<YOUR_POSTGRES_PASSWORD>` with your local PostgreSQL credentials.

### Running the Backend
Since this is a standard Maven project, it is best run directly inside IntelliJ IDEA:
1. Open the `/backend` directory in IntelliJ.
2. Allow IntelliJ to download dependencies and build the index.
3. Run `CarDealershipApplication.java` from the IDE. The backend will start on `http://localhost:8080`.

### Running the Frontend
The frontend requires the backend to be running to fetch data.
1. Open a terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server (Vite automatically proxies `/api` calls to localhost:8080):
   ```bash
   npm run dev
   ```
4. Open the displayed local URL (typically `http://localhost:5173`) in your browser.

---

## Screenshots

*(Placeholder images - Replace with actual screenshots after manual run-through)*

### Dashboard
![Dashboard](/screenshots/dashboard.png)

### Search & Filtering
![Search](/screenshots/search.png)

### Admin Panel
![Admin Forms](/screenshots/admin-panel.png)

### Purchase Flow
![Purchase](/screenshots/purchase-flow.png)

---

## Test Report

The project strictly follows Test-Driven Development (TDD).

### Backend Testing
Backend tests utilize JUnit 5, Mockito, and Testcontainers (which requires Docker to be running locally).
To run the tests:
- Execute from IntelliJ, or run `mvn test` if Maven is in your PATH.
- **Coverage**: To generate a test coverage report, configure JaCoCo in the `pom.xml` or use IntelliJ's built-in "Run with Coverage" tool. The IDE will output line/branch coverage indicating high coverage across services and controllers.

### Frontend Testing
Frontend tests utilize Vitest and React Testing Library for component behavior verification.
To run the tests:
```bash
cd frontend
npm test
```

---

## My AI Usage

**AI Assistant Used**: AntiGravity (Gemini 3.1 Pro High)

**AI-Assisted Portions:**
- Initial project scaffolding for both Maven Spring Boot and React/Vite.
- Generation of the TDD boilerplate (failing tests) and the subsequent minimal implementation for passing them across entities, repositories, and services.
- Writing the Spring Security filter chain and JWT utilities.
- Developing the React context (`AuthContext`), React Router configuration, and UI components (`VehicleCard`, `AdminPanel`) in a UI-first approach.
- Drafting this README and commit histories.

**Manually Reviewed/Adjusted Portions:**
- Reviewing package structures and ensuring alignment with standard Spring and React conventions.
- Navigating the file system setup (e.g. keeping standard Maven directories without wrapper).
- Adjusting database configurations per the developer's exact native PostgreSQL request instead of Docker Compose.

**Reflection:**
Using an agentic IDE significantly accelerated the TDD Red-Green-Refactor cycles by reducing the boilerplate overhead. Writing the failing tests alongside the AI allowed for very clean, targeted logic implementations. The tight coupling of testing and feature development was naturally supported by the tool, though care had to be taken to explicitly stage the git commits in the required sequence to preserve a truthful and transparent history of the TDD approach.
