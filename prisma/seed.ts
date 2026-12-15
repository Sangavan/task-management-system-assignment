
import "dotenv/config";
import prisma from "../src/lib/prisma";

const sampleTasks = [
  {
    title: "Build Portfolio Website",
    description: "Create a personal portfolio website using Next.js.",
    status: "TODO" as const,
    priority: "HIGH" as const,
    dueDate: new Date("2026-12-25"),
  },
  {
    title: "Learn Next.js",
    description: "Practice Next.js routing and API development.",
    status: "IN_PROGRESS" as const,
    priority: "MEDIUM" as const,
    dueDate: new Date("2026-12-28"),
  },
  {
    title: "Study PostgreSQL",
    description: "Learn database queries and relationships.",
    status: "TODO" as const,
    priority: "MEDIUM" as const,
    dueDate: new Date("2026-12-30"),
  },
  {
    title: "Develop Login API",
    description: "Implement user authentication endpoints.",
    status: "IN_PROGRESS" as const,
    priority: "HIGH" as const,
    dueDate: new Date("2027-01-05"),
  },
  {
    title: "Complete React Practice",
    description: "Practice React components and hooks.",
    status: "COMPLETED" as const,
    priority: "LOW" as const,
    dueDate: new Date("2026-12-20"),
  },
  {
    title: "Design Dashboard",
    description: "Create a responsive task management dashboard.",
    status: "TODO" as const,
    priority: "HIGH" as const,
    dueDate: new Date("2027-01-10"),
  },
  {
    title: "Learn Prisma ORM",
    description: "Practice Prisma models and CRUD operations.",
    status: "COMPLETED" as const,
    priority: "MEDIUM" as const,
    dueDate: new Date("2026-12-22"),
  },
  {
    title: "Write Project Documentation",
    description: "Prepare technical documentation for the project.",
    status: "IN_PROGRESS" as const,
    priority: "LOW" as const,
    dueDate: new Date("2027-01-15"),
  },
  {
    title: "Test Task Management API",
    description: "Test all API endpoints and validation responses.",
    status: "TODO" as const,
    priority: "MEDIUM" as const,
    dueDate: new Date("2027-01-12"),
  },
  {
    title: "Deploy Next.js Application",
    description: "Deploy the completed application to a hosting platform.",
    status: "TODO" as const,
    priority: "HIGH" as const,
    dueDate: new Date("2027-01-20"),
  },
];

async function main() {
  await prisma.task.createMany({
    data: sampleTasks,
  });

  console.log("10 sample tasks inserted successfully!");
}

main()
  .catch((error) => {
    console.error("Error while seeding database:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
