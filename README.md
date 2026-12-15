# Task Management System

A full-stack Task Management System built with **Next.js, TypeScript, Tailwind CSS, PostgreSQL, and Prisma ORM**.

This application allows users to efficiently manage tasks with features such as task creation, editing, deletion, searching, filtering, sorting, and pagination.

## Features

- **Create Tasks** – Add new tasks with titles, descriptions, priorities, and statuses.
- **View Tasks** – Display tasks in an organized interface.
- **Update Tasks** – Edit existing task details.
- **Delete Tasks** – Delete tasks with a confirmation dialog.
- **Search Tasks** – Search tasks by title.
- **Filter Tasks** – Filter tasks by status and priority.
- **Combined Filters** – Apply multiple filters together.
- **Sorting** – Organize tasks using sorting options.
- **Pagination** – Navigate through task lists page by page.
- **Success Notifications** – Display success messages after operations.
- **Database Integration** – Store task information in PostgreSQL using Prisma ORM.

## Technologies Used

| Category | Technology |
|---|---|
| Frontend | Next.js |
| Programming Language | TypeScript |
| Styling | Tailwind CSS |
| Backend | Next.js API Route Handlers |
| Database | PostgreSQL |
| ORM | Prisma ORM |
| Package Manager | npm |
| Version Control | Git & GitHub |

## Project Structure

```text
task-management-system/
│
├── app/
│   ├── api/
│   │   ├── tasks/
│   │   │   ├── [id]/
│   │   │   │   └── route.ts
│   │   │   └── route.ts
│   │   └── test-db/
│   │       └── route.ts
│   │
│   ├── tasks/
│   │   └── page.tsx
│   ├── page.tsx
│   └── layout.tsx
│
├── components/
│   └── tasks/
│       ├── DeleteConfirmModal.tsx
│       ├── SuccessModal.tsx
│       ├── TaskCard.tsx
│       ├── TaskFilters.tsx
│       ├── TaskForm.tsx
│       └── TaskList.tsx
│
├── prisma/
│   ├── migrations/
│   ├── schema.prisma
│   └── seed.ts
│
├── src/
│   └── lib/
│       └── prisma.ts
│
├── prisma7.config.ts
├── package.json
└── README.md
```

## Getting Started

Follow these instructions to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/Sangavan/task-management-system-assignment.git
```

### 2. Navigate to the Project Directory

```bash
cd task-management-system-assignment
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory and configure your PostgreSQL database connection.

```env
DATABASE_URL="postgresql://USERNAME:PASSWORD@localhost:5432/DATABASE_NAME"
```

Replace the placeholder values with your PostgreSQL database credentials.

**Important:** Never upload your actual `.env` file or database credentials to GitHub.

### 5. Generate Prisma Client

```bash
npx prisma generate
```

### 6. Run Database Migrations

```bash
npx prisma migrate dev
```

### 7. Seed the Database

```bash
npx prisma db seed
```

This runs the configured Prisma seed script to insert sample task data.

### 8. Start the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to access the application.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve tasks |
| POST | `/api/tasks` | Create a new task |
| GET | `/api/tasks/[id]` | Retrieve a specific task |
| PUT | `/api/tasks/[id]` | Update an existing task |
| DELETE | `/api/tasks/[id]` | Delete a task |

## Database

The application uses **PostgreSQL** as its database and **Prisma ORM** for database access and management.

The Prisma schema and database migration files are available in the `prisma/` directory.

## GitHub Repository

[Task Management System – GitHub](https://github.com/Sangavan/task-management-system-assignment)

## Author

**Sivaharan Sangavan**

- GitHub: [@Sangavan](https://github.com/Sangavan)
- Portfolio: [sangavan-portfolio.vercel.app](https://sangavan-portfolio.vercel.app/)

---

*Developed as a Task Management System project using modern full-stack web technologies.*