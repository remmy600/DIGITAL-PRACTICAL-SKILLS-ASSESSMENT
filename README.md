# Digital Practical Skills Assessment: Student CRUD API

This project is a complete implementation of the **Digital Practical Skills Assessment** for ICT - Web Development. It demonstrates competency in developing and testing a simple RESTful API using Node.js and Express.js for student records.

## ✅ Assessment Checklist
- [x] **Task 1**: Install required packages (Node.js, Express, React, Tailwind, Framer Motion).
- [x] **Task 2**: Create an Express server (`server.ts`).
- [x] **Task 3**: Create API routes using GET, POST, PUT, and DELETE methods.
- [x] **Task 4**: Test API endpoints (Built-in testing UI and RESTful compliance).
- [x] **Task 5**: UI and Documentation ready for submission.

## 📡 Sample API Routes (Implemented)
As per evaluation requirements, the following standard student routes are operational:

| Method | Endpoint | Purpose |
|--------|----------|---------|
| **GET** | `/students` | Retrieve all student records |
| **POST** | `/students` | Create a new student record |
| **PUT** | `/students/:id` | Update an existing student record |
| **DELETE** | `/students/:id` | Delete a student record |

## 📦 Project Structure

- `server.ts`: The Express server entry point, handling API routes and serving the React app.
- `src/App.tsx`: The main React component containing the dashboard and CRUD logic.
- `metadata.json`: Contains application metadata and permissions.
- `package.json`: Manages scripts and dependencies for both frontend and backend.

## ⚡ Setup & Development

### Scripts
- `npm run dev`: Starts the development server with Vite middleware for HMR.
- `npm run build`: Bundles the React frontend and compiles the Express server for production.
- `npm run start`: Runs the production-compiled server.
- `npm run lint`: Checks for TypeScript errors.

### Environment
The app binds to `0.0.0.0:3000` to satisfy the requirements of the AI Studio hosting environment.
