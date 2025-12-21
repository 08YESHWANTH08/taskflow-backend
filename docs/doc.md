# TaskFlow Backend – Engineering Notes

## Phase 0 – Day 1: Backend Initialization & Server Setup

### Objective
Set up a production-ready backend foundation using Node.js, Express, and TypeScript with proper tooling and structure.

---

### 1. Environment Setup

- Installed Node.js (LTS).
- Verified installation using:
  - `node -v`
  - `npm -v`

#### Issue Faced
- `npm` command not recognized.
- PowerShell script execution blocked.

#### Fixes Applied
```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
Learning
npm is bundled with Node.js.

PowerShell execution policies can block npm scripts.

2. Project Initialization
Command:

bash
Copy code
npm init -y
Outcome:

Generated package.json to manage dependencies and scripts.

3. Dependency Installation
Installed runtime dependency:

bash
Copy code
npm install express
Installed development dependencies:

bash
Copy code
npm install -D typescript ts-node-dev @types/node @types/express
Purpose:

Express → HTTP server framework

TypeScript → Type safety

ts-node-dev → Hot reload during development

@types → Type definitions for Node & Express

4. TypeScript Configuration
Initialized TypeScript:

bash
Copy code
npx tsc --init
Updated tsconfig.json:

json
Copy code
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "CommonJS",
    "rootDir": "src",
    "outDir": "dist",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true
  }
}
Learning:

rootDir and outDir separate source and build output.

strict mode enforces safer code.

5. Project Structure
Created directories:

bash
Copy code
mkdir src
mkdir docs
Created files (PowerShell):

powershell
Copy code
New-Item src/app.ts -ItemType File
New-Item src/server.ts -ItemType File
Structure:

pgsql
Copy code
taskflow-backend/
├── src/
│   ├── app.ts
│   └── server.ts
├── docs/
│   └── engineering-notes.md
├── package.json
├── tsconfig.json
6. Express App Setup
src/app.ts

ts
Copy code
import express from "express";

const app = express();

app.use(express.json());

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "OK" });
});

export default app;
Learning:

app.ts handles app configuration.

Health endpoint is used for monitoring and deployment checks.

7. Server Entry Point
src/server.ts

ts
Copy code
import app from "./app";

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
Learning:

server.ts only starts the server.

Separating app and server improves testability and scalability.

8. npm Script Configuration
Updated package.json:

json
Copy code
"scripts": {
  "dev": "ts-node-dev --respawn --transpile-only src/server.ts"
}
Command to run server:

bash
Copy code
npm run dev
Outcome:

Backend runs locally on port 5000.

9. Verification
Endpoint tested:

bash
Copy code
GET http://localhost:5000/health
Response:

json
Copy code
{
  "status": "OK"
}
Day 1 Outcome
Backend initialized with Express + TypeScript.

Proper project structure established.

Development server running with hot reload.

Documentation created alongside development.

Key Learnings
Environment setup is part of real engineering work.

TypeScript + Express is a strong production baseline.

Clear separation of concerns improves maintainability.

Documentation helps retain long-term understanding.

yaml
Copy code

---

### ✅ You’re officially DONE with Day 1.

Next (tomorrow / next message):
**Day 2:**
- Environment variables (`dotenv`)
- Config layer
- Centralized error handling
- Clean folder architecture (real production style)
PHASE 0 – DAY 2
Environment Config + Production Structure
1️⃣ Install dotenv
npm install dotenv

2️⃣ Create environment files
New-Item .env -ItemType File
New-Item .env.example -ItemType File

3️⃣ Update .env
PORT=5000
NODE_ENV=development

4️⃣ Update .env.example
PORT=
NODE_ENV=

5️⃣ Create config folder
mkdir src/config
New-Item src/config/env.ts -ItemType File

6️⃣ src/config/env.ts
import dotenv from "dotenv";

dotenv.config();

export const env = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || "development"
};

7️⃣ Update src/server.ts
import app from "./app";
import { env } from "./config/env";

app.listen(env.port, () => {
  console.log(`Server running on port ${env.port} in ${env.nodeEnv} mode`);
});

8️⃣ Create core folders (production structure)
mkdir src/routes
mkdir src/controllers
mkdir src/services
mkdir src/middlewares
mkdir src/utils

9️⃣ Run server
npm run dev

📄 DAY 2 – FULL DOCUMENTATION (PASTE THIS)
## Phase 0 – Day 2: Environment Configuration & Project Structure

### Objective
Introduce environment-based configuration and establish a scalable production-grade folder structure.

---

### 1. Environment Variables

Installed dotenv:
```bash
npm install dotenv


Created environment files:

.env → actual environment values

.env.example → template for other developers

.env:

PORT=5000
NODE_ENV=development


.env.example:

PORT=
NODE_ENV=


Learning:

Environment variables prevent hardcoding sensitive or environment-specific values.

.env.example improves team collaboration.

2. Centralized Environment Config

Created:

src/config/env.ts

import dotenv from "dotenv";

dotenv.config();

export const env = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || "development"
};


Learning:

Central config avoids direct process.env usage across codebase.

Makes code cleaner and easier to maintain.

3. Server Update

Updated server.ts to use env config:

import app from "./app";
import { env } from "./config/env";

app.listen(env.port, () => {
  console.log(`Server running on port ${env.port} in ${env.nodeEnv} mode`);
});

4. Production Folder Structure

Created folders:

src/
├── config/
├── routes/
├── controllers/
├── services/
├── middlewares/
├── utils/


Purpose:

routes → API routes

controllers → request/response handling

services → business logic

middlewares → auth, error handling

utils → helper functions

Day 2 Outcome

Environment-based configuration implemented.

Application no longer relies on hardcoded values.

Scalable backend folder structure created.

Backend still runs successfully using npm run dev.

Production Mindset Gained

Separation of configuration from code.

Readiness for multiple environments (dev, prod).

Clean architecture for future feature growth.
## Phase 0 – Day 3: Error Handling & Validation Setup

### Objective
Implement centralized error handling and request validation to improve API reliability and maintainability.

---

### 1. Custom Error Class

Created `AppError` utility to represent operational errors with HTTP status codes.

File:
src/utils/AppError.ts

yaml
Copy code

Purpose:
- Standardize error handling
- Avoid throwing raw Error objects in business logic

---

### 2. Global Error Middleware

Created:
src/middlewares/error.middleware.ts

yaml
Copy code

Responsibilities:
- Catch all errors
- Send structured error responses
- Hide internal server errors from clients

Registered middleware in `app.ts`.

---

### 3. Validation Middleware (Zod)

Installed `zod` for schema validation.

Created reusable validation middleware:
src/middlewares/validate.middleware.ts

yaml
Copy code

Purpose:
- Validate request body, params, and query
- Fail fast before controller logic executes

---

### 4. Error Flow Test

Added temporary `/error-test` route to confirm:
- Global error middleware works
- Unhandled errors return consistent response

---

## Day 3 Outcome

- Centralized error handling implemented.
- Custom error class introduced.
- Validation layer ready for future APIs.
- Backend now handles failures gracefully.

---

## Production Mindset Gained

- Never expose raw errors to clients.
- Validate inputs before business logic.
- Centralize cross-cutting concerns.
mongodb user name: yeshwantharul7482_db_user
mongodb cluster password: OfShCmTej4tjh8yb
## Phase 0 – Day 4: Database Connection & Data Layer

### Objective
Integrate MongoDB and establish a foundational data layer using Mongoose for production-ready backend.

---

### 1. MongoDB Setup

Installed Mongoose:
```bash
npm install mongoose
Added MongoDB URI to environment variables:

.env
env
Copy code
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/taskflow
.env.example
env
Copy code
PORT=
NODE_ENV=
MONGO_URI=
Learning:

Database credentials must never be hardcoded.

Environment-based DB config is production standard.

MongoDB Atlas provides a cloud-based, production-ready database.

2. Database Connection Layer
Created:

arduino
Copy code
src/config/db.ts
ts
Copy code
import mongoose from "mongoose";

export const connectDB = async (mongoUri: string) => {
  try {
    await mongoose.connect(mongoUri);
    console.log("MongoDB connected");
  } catch (error) {
    console.error("MongoDB connection failed");
    process.exit(1);
  }
};
Responsibilities:

Handle MongoDB connection

Exit process on connection failure

Learning:

Fail fast if critical dependencies are unavailable.

Separating DB connection improves maintainability.

3. Centralized Environment Config
Updated src/config/env.ts:

ts
Copy code
import dotenv from "dotenv";

dotenv.config();

export const env = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || "development",
  mongoUri: process.env.MONGO_URI as string
};
Learning:

Centralized config avoids scattering process.env calls.

Easier for team collaboration and multiple environments.

4. Server Initialization Flow
Updated src/server.ts:

ts
Copy code
import app from "./app";
import { env } from "./config/env";
import { connectDB } from "./config/db";

const startServer = async () => {
  await connectDB(env.mongoUri);

  app.listen(env.port, () => {
    console.log(`Server running on port ${env.port}`);
  });
};

startServer();
Learning:

Connect to database before accepting traffic.

Ensures app does not run without DB access.

5. Data Models
Created models folder:

bash
Copy code
src/models/
Implemented example User model (src/models/user.model.ts):

ts
Copy code
import { Schema, model } from "mongoose";

const userSchema = new Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true
    },
    password: {
      type: String,
      required: true
    }
  },
  { timestamps: true }
);

export const User = model("User", userSchema);
Purpose:

Centralized schema definitions

Enforces data consistency

Prepares project for user authentication

6. MongoDB Atlas Integration
Switched from local MongoDB to MongoDB Atlas (cloud).

Connected backend using Atlas connection string stored in .env.

Example:

ini
Copy code
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/taskflow
Learning:

MongoDB does not require pre-created collections to connect.

Databases and collections are created automatically on first write.

Cloud databases are preferred in production environments.

Outcome:

Backend successfully connects to MongoDB Atlas during startup.

Day 4 Outcome
MongoDB connected successfully.

Database connection centralized in db.ts.

Environment-based configuration applied.

Initial data model (User) created.

Backend now persists data in cloud DB.

Production-ready mindset reinforced: fail fast, centralize configs, prepare for multi-environment deployment.

Production Mindset Gained
Always connect DB before accepting requests.

Use schemas for data consistency.

Separate configuration, models, and server logic.

Prefer cloud databases in production.
Day 5 – TaskFlow Backend Documentation

Date: 2025-12-17
Focus: User Authentication (Signup/Login), MongoDB connection, JWT setup, error handling, and initial project structure.

1️⃣ Project Structure
taskflow-backend/
├── src/
│   ├── config/
│   │   ├── env.ts          # Environment variables
│   │   └── db.ts           # MongoDB connection
│   ├── controllers/
│   │   └── auth.controller.ts   # Signup/Login handlers
│   ├── middlewares/
│   │   ├── error.middleware.ts   # Global error handler
│   │   └── protect.middleware.ts (to be implemented later)
│   ├── models/
│   │   └── user.model.ts    # User schema
│   ├── routes/
│   │   └── auth.routes.ts   # Auth API routes
│   ├── services/
│   │   └── auth.service.ts  # Business logic (signup/login)
│   ├── app.ts               # Express app setup
│   └── server.ts            # Server entry point
├── .env                     # Environment variables
├── package.json
└── tsconfig.json

2️⃣ Environment Setup

.env file:

PORT=5000
NODE_ENV=development
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.griyamu.mongodb.net/
JWT_SECRET=my_super_secret_key_123!


MONGO_URI → your MongoDB Atlas connection string

JWT_SECRET → secret key used to sign JWT tokens

3️⃣ Key Config Files
env.ts
import dotenv from "dotenv";

dotenv.config();

export const env = {
  port: process.env.PORT ? Number(process.env.PORT) : 5000,
  nodeEnv: process.env.NODE_ENV || "development",
  mongoUri: process.env.MONGO_URI as string,
  jwtSecret: process.env.JWT_SECRET as string,
};


Ensures required environment variables are loaded correctly.

server.ts
import app from "./app";
import { env } from "./config/env";
import mongoose from "mongoose";

const startServer = async () => {
  try {
    await mongoose.connect(env.mongoUri);
    console.log("✅ MongoDB connected");

    app.listen(env.port, () => {
      console.log(`🚀 Server running on port ${env.port}`);
    });
  } catch (err) {
    console.error("MongoDB connection failed:", err);
    process.exit(1);
  }
};

startServer();

4️⃣ User Model
import { Schema, model } from "mongoose";

const userSchema = new Schema(
  {
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
  },
  { timestamps: true }
);

export const User = model("User", userSchema);


Stores email and hashed password.

timestamps: true → automatically creates createdAt and updatedAt.

5️⃣ Auth Service

auth.service.ts

Handles business logic for signup/login.

Uses bcrypt for password hashing and JWT for token generation.

import { User } from "../models/user.model";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { env } from "../config/env";
import { AppError } from "../utils/AppError";

export const signup = async (email: string, password: string) => {
  if (!email || !password) throw new AppError("Email and password required", 400);

  const existingUser = await User.findOne({ email });
  if (existingUser) throw new AppError("User already exists", 400);

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({ email, password: hashedPassword });

  return { id: user._id, email: user.email };
};

export const login = async (email: string, password: string) => {
  if (!email || !password) throw new AppError("Email and password required", 400);

  const user = await User.findOne({ email });
  if (!user) throw new AppError("Invalid credentials", 401);

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new AppError("Invalid credentials", 401);

  const token = jwt.sign({ id: user._id }, env.jwtSecret, { expiresIn: "1d" });
  return { token };
};

6️⃣ Auth Controller

auth.controller.ts

import { Request, Response, NextFunction } from "express";
import * as AuthService from "../services/auth.service";

export const signup = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = req.body;
    const user = await AuthService.signup(email, password);
    res.status(201).json({ success: true, user });
  } catch (err) {
    next(err);
  }
};

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = req.body;
    const data = await AuthService.login(email, password);
    res.status(200).json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

7️⃣ Auth Routes
import { Router } from "express";
import { signup, login } from "../controllers/auth.controller";

const router = Router();

router.post("/signup", signup);
router.post("/login", login);

export default router;


All auth endpoints are prefixed with /api/auth.

8️⃣ Global Error Handler

error.middleware.ts

import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/AppError";

export const globalErrorHandler = (err: any, _req: Request, res: Response, _next: NextFunction) => {
  console.error("Global Error:", err);

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
    });
  }

  return res.status(500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
};


Logs all errors

Handles both AppError and unknown errors.

9️⃣ App Setup

app.ts

import express from "express";
import { globalErrorHandler } from "./middlewares/error.middleware";
import authRoutes from "./routes/auth.routes";

const app = express();

// Parse JSON
app.use(express.json());

// Root route
app.get("/", (_req, res) => {
  res.status(200).json({ message: "TaskFlow Backend is running!" });
});

// Auth routes
app.use("/api/auth", authRoutes);

// Health check
app.get("/health", (_req, res) => {
  res.status(200).json({ status: "OK" });
});

// Test error
app.get("/error-test", () => {
  throw new Error("Test error");
});

// Global error handler
app.use(globalErrorHandler);

export default app;

10️⃣ Testing Notes

Signup Test (Postman)

POST http://localhost:5000/api/auth/signup

Body (raw JSON):

{
  "email": "test@example.com",
  "password": "123456"
}


Response:

{
  "success": true,
  "user": {
    "id": "<MongoDB ObjectId>",
    "email": "test@example.com"
  }
}


Login Test

POST http://localhost:5000/api/auth/login

Body (raw JSON):

{
  "email": "test@example.com",
  "password": "123456"
}


Response:

{
  "success": true,
  "data": {
    "token": "<JWT token>"
  }
}

11️⃣ Notes / Observations

req.body must be JSON, with Content-Type: application/json.

Global error handler logs actual errors — useful for debugging.

JWT middleware (protect) can be implemented later for protected routes.

MongoDB connection verified ✅

# TaskFlow Backend – Day 5 Documentation

## Day 5 Goal

Make authentication **production‑ready** by implementing JWT‑based protection, verifying unauthorized access, and validating that protected routes work correctly.

---

## What Was Built on Day 5

### 1. JWT Authentication Flow

* User signs up → password hashed using `bcrypt`
* User logs in → JWT token generated using `jsonwebtoken`
* Token contains user identifier:

```ts
jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: "1d" })
```

This token is required for accessing protected routes.

---

### 2. protect.middleware.ts

Purpose: **Block unauthenticated users from accessing protected APIs**

```ts
import { Request, Response, NextFunction } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import { env } from "../config/env";
import { AppError } from "../utils/AppError";

export const protect = (
  req: Request,
  _res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw new AppError("Not authorized", 401);
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, env.jwtSecret) as JwtPayload & { id: string };
    req.user = { id: decoded.id };
    next();
  } catch {
    throw new AppError("Invalid token", 401);
  }
};
```

### Why this exists

* Prevents anonymous access
* Attaches authenticated user info to `req.user`
* Centralized auth logic

---

### 3. TypeScript Request Augmentation

To fix TypeScript error:

> Property 'user' does not exist on type Request

Created:

**`src/types/express.d.ts`**

```ts
import "express";

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
      };
    }
  }
}
```

And ensured `tsconfig.json` includes:

```json
"include": ["src"]
```

---

### 4. Where protect Middleware Is Used

Important decision:

❌ **Do NOT apply protect globally**

```ts
app.use(protect); // ❌ wrong
```

✅ Apply only to protected routes

Example:

```ts
router.get("/me", protect, getProfile);
```

Reason:

* Auth routes (`/signup`, `/login`) must remain public
* Business APIs should be protected

---

### 5. Auth Routes (Public)

```ts
router.post("/signup", signup);
router.post("/login", login);
```

These routes intentionally **do NOT** use `protect`.

---

### 6. Protected Route Testing

#### Without Token

Request:

```
GET /api/users/me
```

Response:

```json
{
  "success": false,
  "message": "Not authorized"
}
```

✅ Correct behavior

---

#### With Invalid Token

Header:

```
Authorization: Bearer invalid_token
```

Response:

```json
{
  "success": false,
  "message": "Invalid token"
}
```

✅ Correct behavior

---

#### With Valid Token

Header:

```
Authorization: Bearer <JWT_TOKEN>
```

Request succeeds and `req.user.id` is available.

---

### 7. Global Error Handling Verified

**error.middleware.ts** correctly catches:

* AppError → controlled response
* Unknown errors → 500 Internal Server Error

No crashes, no unhandled promise rejections.

---

### 8. MongoDB Atlas Issue (Non‑Code)

Error encountered:

```
Could not connect to any servers in your MongoDB Atlas cluster
```

Cause:

* IP not whitelisted in MongoDB Atlas

Fix:

* Atlas → Network Access → Add IP → `0.0.0.0/0`

✅ Not a backend bug

---

## Day 5 Outcome

✅ Authentication is production‑ready
✅ JWT security implemented correctly
✅ Middleware architecture understood
✅ Route‑level protection established
✅ Strong foundation for business APIs

---

## Ready for Day 6

Next step will introduce **Task CRUD APIs** using:

* User ownership
* Protected routes
* Real business logic

Day 5 ends here.
Day 6: Backend API Testing and JWT Authentication

Objective: Implement and test authentication and task management APIs with JWT-based protection. Validate CRUD operations using Postman.

1. JWT Authentication Setup

Middleware: protect.middleware.ts

Extracts the JWT from the Authorization header.

Verifies the token using the secret key.

Attaches the user info to req.user if token is valid.

Throws error if token is invalid or missing.

Code Snippet:

import { Request, Response, NextFunction } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import { env } from "../config/env";
import { AppError } from "../utils/AppError";

export const protect = (
  req: Request,
  _res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;
  console.log("HEADERS RECEIVED:", req.headers);

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw new AppError("Not authorized", 401);
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, env.jwtSecret) as JwtPayload;

    if (!decoded || typeof decoded !== "object" || !decoded.id) {
      throw new AppError("Invalid token", 401);
    }

    req.user = { id: decoded.id };
    next();
  } catch (err) {
    throw new AppError("Invalid token", 401);
  }
};


Testing:

Endpoint: GET /api/auth/protected-test

Headers: Authorization: Bearer <token>

Expected Result: Access granted for valid token.

Actual Result Screenshot:
![alt text](image.png)
Response Example:

{
  "success": true,
  "message": "You accessed a protected route!",
  "user": {
    "id": "<user_id>"
  }
}

2. User Authentication APIs
2.1 Signup

Endpoint: POST /api/auth/signup

Body Example:

{
  "email": "test@example.com",
  "password": "password123"
}


Response: Returns success or “User already exists” error.

Screenshot Placeholder:
![alt text](image-1.png)

2.2 Login

Endpoint: POST /api/auth/login

Body Example:

{
  "email": "test@example.com",
  "password": "password123"
}


Response: Returns JWT token for protected route access.

![alt text](image-2.png)

3. Task Management APIs

Controller: task.controller.ts

Features Tested: Create, Read, Update, Delete tasks for authenticated users.

3.1 Create Task

Endpoint: POST /api/tasks/

Headers: Authorization: Bearer <token>

Body Example:

{
  "title": "Finish backend test",
  "description": "Complete task routes testing"
}


Response: Returns the created task.

Screenshot Placeholder:
![alt text](image-3.png)

3.2 Get My Tasks

Endpoint: GET /api/tasks/

Headers: Authorization: Bearer <token>

Response: Returns all tasks of logged-in user.

Screenshot Placeholder:
![alt text](image-4.png)

3.3 Update Task

Endpoint: PATCH /api/tasks/<task_id>

Headers: Authorization: Bearer <token>

Body Example:

{
  "title": "Updated backend test",
  "completed": true
}


Response: Returns updated task details.

Screenshot Placeholder:
![alt text](image-5.png)

3.4 Delete Task

Endpoint: DELETE /api/tasks/<task_id>

Headers: Authorization: Bearer <token>

Response: Success message confirming deletion.

Screenshot Placeholder:
![alt text](image-6.png)

4. Notes / Observations

Protected routes (/tasks endpoints) cannot be accessed without a valid JWT.

CRUD operations work only for the authenticated user; a user cannot modify or delete tasks of others.

Errors such as missing title or invalid token are handled using AppError with proper HTTP status codes.

All routes successfully tested in Postman, screenshots captured for documentation.