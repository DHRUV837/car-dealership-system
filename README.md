# Car Dealership Inventory System

A full-stack web application designed as a TDD kata submission. The system provides role-based inventory management for a car dealership. Users can browse and purchase vehicles, while Admins have full CRUD access and can restock inventory. 

## Architecture Summary
- **Backend**: Java 21 or 22, Spring Boot 3, Spring Web, Spring Data JPA, Spring Security, Validation.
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
2. Navigate to `backend/src/main/resources/application.yml` and update the placeholders `postgres` and `postgres` with your local PostgreSQL credentials.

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

## Login Page

![Login](Login.png)
## Registration Page

![Register](Register.png)

## Vehicle  && User Dashboard

![Dashboard](UserDashboard.png)



### Admin Restock
![Admin Forms](AdminRestock.png)

### Add New Vehicle by Admin
![Add new vehicle](AddVehiclen.png)

## Test Report

The project strictly follows Test-Driven Development (TDD).

### Backend Testing
Backend tests utilize JUnit 5, Mockito, and Testcontainers (which requires Docker to be running locally).
To run the tests:
- Execute from IntelliJ, or run `mvn test` if Maven is in your PATH.
- **Coverage**: To generate a test coverage report, configure JaCoCo in the `pom.xml` or use IntelliJ's built-in "Run with Coverage" tool. The IDE will output line/branch coverage indicating high coverage across services and controllers.
![Coverage](backend-coverage.png)


## My AI Usage

**AI Assistant Used**: AntiGravity (Gemini 3.1 Pro High)

🤖 My AI Usage

## AI Tools Used

### ChatGPT

I used ChatGPT for:

- Understanding Spring Boot concepts
- Debugging backend errors
- Improving implementation approaches
- Designing test cases
- Understanding authentication flow
- Writing project documentation

Examples:

- Debugging JWT authentication issues
- Resolving Spring Boot configuration problems
- Understanding JUnit and MockMvc testing


---

### AntiGravity AI
I used AntiGravity AI during development for:

- Generating initial implementation suggestions
- Creating test case templates
- Reviewing project structure
- Identifying possible improvements
- Assisting with debugging

**Manually Reviewed/Adjusted Portions:**
- Reviewing package structures and ensuring alignment with standard Spring and React conventions.
- Navigating the file system setup (e.g. keeping standard Maven directories without wrapper).
- Adjusting database configurations per the developer's exact native PostgreSQL request instead of Docker Compose.

**Reflection:**
Using an agentic IDE significantly accelerated the TDD Red-Green-Refactor cycles by reducing the boilerplate overhead. Writing the failing tests alongside the AI allowed for very clean, targeted logic implementations. The tight coupling of testing and feature development was naturally supported by the tool, though care had to be taken to explicitly stage the git commits in the required sequence to preserve a truthful and transparent history of the TDD approach.
