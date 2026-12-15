
import { NextResponse } from "next/server";
import prisma from "@/src/lib/prisma";

const validStatuses = ["TODO", "IN_PROGRESS", "COMPLETED"];
const validPriorities = ["LOW", "MEDIUM", "HIGH"];

const validSortFields = ["createdAt", "dueDate"];
const validSortOrders = ["asc", "desc"];

// POST: Create a new task
export async function POST(request: Request) {
  try {
    // Safely parse JSON request body
    let body;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { message: "Invalid JSON request body." },
        { status: 400 }
      );
    }

    // Validate request body structure
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { message: "Invalid request body." },
        { status: 400 }
      );
    }

    const {
      title,
      description,
      status,
      priority,
      dueDate,
    } = body;

    // Validate required fields
    if (
      typeof title !== "string" ||
      !title.trim() ||
      typeof description !== "string" ||
      !description.trim() ||
      !dueDate
    ) {
      return NextResponse.json(
        { message: "Title, description and due date are required." },
        { status: 400 }
      );
    }

    // Validate status
    if (status !== undefined && !validStatuses.includes(status)) {
      return NextResponse.json(
        { message: "Invalid task status." },
        { status: 400 }
      );
    }

    // Validate priority
    if (priority !== undefined && !validPriorities.includes(priority)) {
      return NextResponse.json(
        { message: "Invalid task priority." },
        { status: 400 }
      );
    }

    // Validate due date
    if (typeof dueDate !== "string") {
      return NextResponse.json(
        { message: "Invalid due date." },
        { status: 400 }
      );
    }

    const parsedDate = new Date(dueDate);

    if (Number.isNaN(parsedDate.getTime())) {
      return NextResponse.json(
        { message: "Invalid due date." },
        { status: 400 }
      );
    }

    // Create task using Prisma
    const task = await prisma.task.create({
      data: {
        title: title.trim(),
        description: description.trim(),
        status: status ?? "TODO",
        priority: priority ?? "MEDIUM",
        dueDate: parsedDate,
      },
    });

    return NextResponse.json(
      {
        message: "Task created successfully!",
        task,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Create task error:", error);

    return NextResponse.json(
      { message: "Failed to create task." },
      { status: 500 }
    );
  }
}

// GET: Retrieve tasks with filtering, searching, pagination and sorting
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    // Read filter and search parameters
    const status = searchParams.get("status");
    const priority = searchParams.get("priority");
    const search = searchParams.get("search");

    // Read pagination parameters
    const pageParam = searchParams.get("page") ?? "1";
    const limitParam = searchParams.get("limit") ?? "10";

    const page = Number(pageParam);
    const limit = Number(limitParam);

    // Read sorting parameters
    const sortBy = searchParams.get("sortBy") ?? "createdAt";
    const sortOrder = searchParams.get("sortOrder") ?? "desc";

    // Validate pagination parameters
    if (
      !Number.isInteger(page) ||
      page < 1 ||
      !Number.isInteger(limit) ||
      limit < 1 ||
      limit > 100
    ) {
      return NextResponse.json(
        {
          message:
            "Page must be a positive integer and limit must be between 1 and 100.",
        },
        { status: 400 }
      );
    }

    // Validate sorting field
    if (!validSortFields.includes(sortBy)) {
      return NextResponse.json(
        {
          message: "Invalid sorting field. Use createdAt or dueDate.",
        },
        { status: 400 }
      );
    }

    // Validate sorting order
    if (!validSortOrders.includes(sortOrder)) {
      return NextResponse.json(
        {
          message: "Invalid sorting order. Use asc or desc.",
        },
        { status: 400 }
      );
    }

    // Build filtering conditions
    const where: {
      status?: "TODO" | "IN_PROGRESS" | "COMPLETED";
      priority?: "LOW" | "MEDIUM" | "HIGH";
      title?: {
        contains: string;
        mode: "insensitive";
      };
    } = {};

    // Validate status
    if (status && !validStatuses.includes(status)) {
      return NextResponse.json(
        { message: "Invalid task status." },
        { status: 400 }
      );
    }

    // Validate priority
    if (priority && !validPriorities.includes(priority)) {
      return NextResponse.json(
        { message: "Invalid task priority." },
        { status: 400 }
      );
    }

    // Apply status filter
    if (status) {
      where.status = status as "TODO" | "IN_PROGRESS" | "COMPLETED";
    }

    // Apply priority filter
    if (priority) {
      where.priority = priority as "LOW" | "MEDIUM" | "HIGH";
    }

    // Apply title search
    if (search && search.trim()) {
      where.title = {
        contains: search.trim(),
        mode: "insensitive",
      };
    }

    // Calculate how many tasks to skip
    const skip = (page - 1) * limit;

    // Build Prisma sorting condition
    const orderBy =
      sortBy === "dueDate"
        ? { dueDate: sortOrder as "asc" | "desc" }
        : { createdAt: sortOrder as "asc" | "desc" };

    // Retrieve tasks and count matching records
    const [tasks, totalTasks] = await Promise.all([
      prisma.task.findMany({
        where,
        skip,
        take: limit,
        orderBy,
      }),

      prisma.task.count({
        where,
      }),
    ]);

    // Calculate total number of pages
    const totalPages = Math.ceil(totalTasks / limit);

    return NextResponse.json({
      message: "Tasks retrieved successfully!",
      currentPage: page,
      totalTasks,
      totalPages,
      tasks,
    });
  } catch (error) {
    console.error("Get tasks error:", error);

    return NextResponse.json(
      { message: "Failed to retrieve tasks." },
      { status: 500 }
    );
  }
}
