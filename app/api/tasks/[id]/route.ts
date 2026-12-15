
import { NextResponse } from "next/server";
import prisma from "@/src/lib/prisma";

// GET: Retrieve a single task
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    if (!id || id.trim() === "") {
      return NextResponse.json(
        { message: "Invalid task ID." },
        { status: 400 }
      );
    }

    const task = await prisma.task.findUnique({
      where: { id },
    });

    if (!task) {
      return NextResponse.json(
        { message: "Task not found." },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        message: "Task retrieved successfully!",
        task,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Get single task error:", error);

    return NextResponse.json(
      { message: "Failed to retrieve task." },
      { status: 500 }
    );
  }
}

// PUT: Update an existing task
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    if (!id || id.trim() === "") {
      return NextResponse.json(
        { message: "Invalid task ID." },
        { status: 400 }
      );
    }

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { message: "Invalid request body." },
        { status: 400 }
      );
    }

    // Check whether the task exists
    const existingTask = await prisma.task.findUnique({
      where: { id },
    });

    if (!existingTask) {
      return NextResponse.json(
        { message: "Task not found." },
        { status: 404 }
      );
    }

    // Validate updated fields
    const { title, description, status, priority, dueDate } = body;

    if (Object.keys(body).length === 0) {
      return NextResponse.json(
        { message: "Provide at least one field to update." },
        { status: 400 }
      );
    }

    // Validate title
    if (
      title !== undefined &&
      (typeof title !== "string" || !title.trim())
    ) {
      return NextResponse.json(
        { message: "Invalid task title." },
        { status: 400 }
      );
    }

    // Validate description
    if (
      description !== undefined &&
      (typeof description !== "string" || !description.trim())
    ) {
      return NextResponse.json(
        {
          message:
            "Invalid task description. Description cannot be empty.",
        },
        { status: 400 }
      );
    }

    // Validate status
    if (
      status !== undefined &&
      !["TODO", "IN_PROGRESS", "COMPLETED"].includes(status)
    ) {
      return NextResponse.json(
        { message: "Invalid task status." },
        { status: 400 }
      );
    }

    // Validate priority
    if (
      priority !== undefined &&
      !["LOW", "MEDIUM", "HIGH"].includes(priority)
    ) {
      return NextResponse.json(
        { message: "Invalid task priority." },
        { status: 400 }
      );
    }

    // Validate due date
    let parsedDueDate: Date | undefined;

    if (dueDate !== undefined) {
      if (typeof dueDate !== "string") {
        return NextResponse.json(
          { message: "Invalid due date." },
          { status: 400 }
        );
      }

      parsedDueDate = new Date(dueDate);

      if (Number.isNaN(parsedDueDate.getTime())) {
        return NextResponse.json(
          { message: "Invalid due date." },
          { status: 400 }
        );
      }
    }

    // Update the task using Prisma
    const updatedTask = await prisma.task.update({
      where: { id },
      data: {
        ...(title !== undefined && { title: title.trim() }),
        ...(description !== undefined && {
          description: description.trim(),
        }),
        ...(status !== undefined && { status }),
        ...(priority !== undefined && { priority }),
        ...(parsedDueDate !== undefined && {
          dueDate: parsedDueDate,
        }),
      },
    });

    return NextResponse.json(
      {
        message: "Task updated successfully!",
        task: updatedTask,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Update task error:", error);

    return NextResponse.json(
      { message: "Failed to update task." },
      { status: 500 }
    );
  }
}

// DELETE: Delete an existing task
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    if (!id || id.trim() === "") {
      return NextResponse.json(
        { message: "Invalid task ID." },
        { status: 400 }
      );
    }

    // Check whether the task exists
    const existingTask = await prisma.task.findUnique({
      where: { id },
    });

    if (!existingTask) {
      return NextResponse.json(
        { message: "Task not found." },
        { status: 404 }
      );
    }

    // Delete the task using Prisma
    await prisma.task.delete({
      where: { id },
    });

    return NextResponse.json(
      { message: "Task deleted successfully!" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Delete task error:", error);

    return NextResponse.json(
      { message: "Failed to delete task." },
      { status: 500 }
    );
  }
}
