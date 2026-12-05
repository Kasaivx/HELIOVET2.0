HelioVet 2.0

A veterinary practice management backend built with TypeScript, NestJS and PostgreSQL.

HelioVet is a veterinary management application designed to organize veterinary clinics, veterinarians, pet owners and their patients through a structured backend API.

The project focuses on backend architecture, authentication, data modelling, relational database management and access-controlled API development.

«Status: Work in progress. Some modules and database models are still under development.»

Tech Stack

Technology| Purpose
TypeScript 6| Primary development language
Node.js| Runtime
NestJS 12| Backend framework
PostgreSQL| Relational database
Prisma ORM 8 (RC)| Database access and data contracts
JWT| Authentication
Passport| Authentication integration
bcrypt| Password hashing
class-validator| Request validation
class-transformer| DTO transformation
pnpm| Package management

Architecture

The application follows NestJS's modular architecture, separating responsibilities into dedicated modules.

Current modules include:

- Authentication: Registration, login, password hashing and JWT authentication.
- Patients: Patient creation and owner relationships.
- Prisma: Database client initialization and database access.

The database layer uses Prisma ORM 8's contract-based approach. The database contract defines models and relationships, while generated contract files provide the application with typed database access.

Implemented Features

Authentication and Authorization

- Clinic registration.
- Pet owner registration.
- Email-based authentication.
- Password hashing and verification using bcrypt.
- JWT-based authentication.
- Protected routes using a custom NestJS authentication guard.
- Duplicate account checks for email, username and phone number.

Clinic Registration

Clinic registration is handled as a database transaction.

The registration process creates the associated records:

1. User account.
2. Clinic profile.
3. Working schedule.
4. Clinic location.
5. Veterinarian profile.

This keeps the related registration records within a single transactional operation.

Newly registered clinics receive a "PENDING" status.

Pet Owners and Patients

The application models pet owners independently from user accounts, allowing the database to represent both registered and guest owners.

Patient records are associated with owners through relational database relationships.

The patient module also contains the beginnings of access-controlled patient retrieval and profile management.

Database Design

The database contract currently defines the following models:

Model| Responsibility
User| Authentication and account information
Owner| Pet owner information
Clinic| Veterinary clinic information
Vet| Veterinarian profiles
Patient| Animal patient records
Appointment| Appointment information
MedicalRecord| Medical history and treatment information
Attachment| Medical record attachments
Product| Clinic inventory products
InvLog| Inventory activity logs
Location| Clinic location information
WorkingSchedule| Clinic working hours

The schema also defines enumerations for user roles, clinic status, appointment status, inventory actions and days of the week.

API

The current authentication routes are:

Method| Endpoint| Description
POST| "/auth/register/clinic"| Register a veterinary clinic
POST| "/auth/register/owner"| Register a pet owner
POST| "/auth/login"| Authenticate an account

The patient module includes a protected creation route:

Method| Endpoint| Access
POST| "/patients"| Authenticated users

Protected endpoints use JWT authentication through the "Authorization" header:

Authorization: Bearer <your-jwt-token>

Request Validation

The application uses NestJS's global "ValidationPipe" with:

- "whitelist": Removes properties that are not defined in the DTO.
- "forbidNonWhitelisted": Rejects requests containing unexpected properties.
- "transform": Transforms incoming payloads into their corresponding DTO classes.

This helps maintain consistent request structures and prevents unexpected properties from entering application logic.

Getting Started

Requirements

- Node.js
- pnpm
- PostgreSQL 15 or newer

Installation

Clone the repository:

git clone https://github.com/Kasaivx/HELIOVET2.0.git

cd HELIOVET2.0

Install dependencies:

pnpm install

Environment Configuration

Create a ".env" file in the project root:

DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/heliovet"
JWT_SECRET="your-development-secret"
PORT=3000

Replace the database credentials and JWT secret with your local development values.

Never commit your actual ".env" file.

Database Setup

Initialize the database using the Prisma ORM 8 workflow:

pnpm prisma db init

Generate the database contract artifacts:

pnpm run contract:emit

The main database contract is located at:

src/prisma/contract.prisma

Generated contract files are maintained alongside it.

Running the Application

Development mode:

pnpm run start:dev

Production build:

pnpm run build

Run the compiled application:

pnpm run start:prod

The server listens on port "3000" by default, unless another port is configured.

Development Commands

Command| Description
"pnpm run start:dev"| Start in watch mode
"pnpm run build"| Compile the application
"pnpm run lint"| Run Oxlint
"pnpm run format"| Format TypeScript files
"pnpm run test"| Run unit tests
"pnpm run test:e2e"| Run end-to-end tests
"pnpm run test:cov"| Generate test coverage
"pnpm run contract:emit"| Generate Prisma contract artifacts

Project Structure

HELIOVET2.0/
│
├── src/
│   ├── auth/
│   │   ├── security/
│   │   ├── auth.module.ts
│   │   ├── auth.service.ts
│   │   ├── jwt-auth.guard.ts
│   │   └── regester.dto.ts
│   │
│   ├── controllers/
│   │   └── auth.controller.ts
│   │
│   ├── patients/
│   │   ├── patients.controller.ts
│   │   ├── patients.service.ts
│   │   ├── patients.dto.ts
│   │   └── patients.module.ts
│   │
│   ├── prisma/
│   │   ├── contract.prisma
│   │   ├── contract.json
│   │   ├── contract.d.ts
│   │   ├── db.ts
│   │   ├── prisma.module.ts
│   │   └── prisma.service.ts
│   │
│   ├── app.module.ts
│   └── main.ts
│
├── prisma.config.ts
├── prisma-8.md
├── package.json
└── tsconfig.json

License

This project is currently marked as unlicensed ("UNLICENSED") in its package configuration.