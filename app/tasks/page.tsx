
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import TaskForm from "@/components/tasks/TaskForm";
import TaskFilters from "@/components/tasks/TaskFilters";
import TaskList from "@/components/tasks/TaskList";
import DeleteConfirmModal from "@/components/tasks/DeleteConfirmModal";
import SuccessModal from "@/components/tasks/SuccessModal";
import FloatingContactButton from "@/components/tasks/FloatingContactButton";

interface Task {
  id: string;
  title: string;
  description: string;
  status: "TODO" | "IN_PROGRESS" | "COMPLETED";
  priority: "LOW" | "MEDIUM" | "HIGH";
  dueDate: string;
  createdAt: string;
  updatedAt: string;
}

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Reference to the All Tasks section
  const taskListRef = useRef<HTMLDivElement>(null);
  const [shouldScrollToTasks, setShouldScrollToTasks] = useState(false);

  // Create and edit form states
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "TODO",
    priority: "MEDIUM",
    dueDate: "",
  });

  const [submitting, setSubmitting] = useState(false);

  // Delete confirmation popup states
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);
  const [deleting, setDeleting] = useState(false);

  // Success popup state
  const [successMessage, setSuccessMessage] = useState("");

  // Search and filter states
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");

  // Sorting states
  const [sortBy, setSortBy] = useState("createdAt");
  const [sortOrder, setSortOrder] = useState("desc");

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalTasksCount, setTotalTasksCount] = useState(0);

  const tasksPerPage = 10;

  // Fetch tasks with search, filters, pagination and sorting
  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const params = new URLSearchParams();

      if (search.trim()) {
        params.append("search", search.trim());
      }

      if (statusFilter) {
        params.append("status", statusFilter);
      }

      if (priorityFilter) {
        params.append("priority", priorityFilter);
      }

      params.append("page", currentPage.toString());
      params.append("limit", tasksPerPage.toString());
      params.append("sortBy", sortBy);
      params.append("sortOrder", sortOrder);

      const response = await fetch(`/api/tasks?${params.toString()}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch tasks.");
      }

      setTasks(data.tasks);
      setTotalPages(data.totalPages);
      setTotalTasksCount(data.totalTasks);
    } catch (error) {
      console.error("Fetch tasks error:", error);

      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }, [
    search,
    statusFilter,
    priorityFilter,
    currentPage,
    sortBy,
    sortOrder,
  ]);

  // Reset to page 1 when search, filters or sorting change
  useEffect(() => {
    setCurrentPage(1);
  }, [search, statusFilter, priorityFilter, sortBy, sortOrder]);

  // Fetch tasks whenever dependencies change
  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  // Scroll to the All Tasks section after the new page loads
  useEffect(() => {
    if (!loading && shouldScrollToTasks) {
      taskListRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

      setShouldScrollToTasks(false);
    }
  }, [loading, shouldScrollToTasks]);

  // Handle pagination and scroll to the task list
  const handlePageChange = (page: number) => {
    if (page === currentPage || page < 1 || page > totalPages) {
      return;
    }

    setShouldScrollToTasks(true);
    setCurrentPage(page);
  };

  // Open form with selected task details
  const handleEditClick = (task: Task) => {
    setEditingTaskId(task.id);

    setFormData({
      title: task.title,
      description: task.description,
      status: task.status,
      priority: task.priority,
      dueDate: task.dueDate.slice(0, 10),
    });

    setIsFormOpen(true);
    setError("");
  };

  // Reset and close the form
  const handleCancelForm = () => {
    setIsFormOpen(false);
    setEditingTaskId(null);

    setFormData({
      title: "",
      description: "",
      status: "TODO",
      priority: "MEDIUM",
      dueDate: "",
    });
  };

  // Create a new task
  const handleCreateTask = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    try {
      setSubmitting(true);
      setError("");

      const response = await fetch("/api/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to create task.");
      }

      handleCancelForm();
      setCurrentPage(1);
      await fetchTasks();

      setSuccessMessage("Task created successfully!");
    } catch (error) {
      console.error("Create task error:", error);

      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // Update an existing task
  const handleUpdateTask = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!editingTaskId) {
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      const response = await fetch(`/api/tasks/${editingTaskId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update task.");
      }

      handleCancelForm();
      await fetchTasks();

      setSuccessMessage("Task updated successfully!");
    } catch (error) {
      console.error("Update task error:", error);

      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // Open custom delete confirmation popup
  const handleDeleteTask = (id: string) => {
    const selectedTask = tasks.find((task) => task.id === id);

    if (selectedTask) {
      setTaskToDelete(selectedTask);
      setError("");
    }
  };

  // Confirm and delete selected task
  const confirmDeleteTask = async () => {
    if (!taskToDelete || deleting) {
      return;
    }

    try {
      setDeleting(true);
      setError("");

      const response = await fetch(`/api/tasks/${taskToDelete.id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete task.");
      }

      setTaskToDelete(null);

      await fetchTasks();

      setSuccessMessage("Task deleted successfully!");
    } catch (error) {
      console.error("Delete task error:", error);

      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    } finally {
      setDeleting(false);
    }
  };

  // Cancel delete confirmation
  const handleCancelDelete = () => {
    if (!deleting) {
      setTaskToDelete(null);
    }
  };

  // Clear all search, filters and sorting values
  const handleClearFilters = () => {
    setSearch("");
    setStatusFilter("");
    setPriorityFilter("");
    setSortBy("createdAt");
    setSortOrder("desc");
    setCurrentPage(1);
  };

  // Dashboard summary values
  const inProgressTasks = tasks.filter(
    (task) => task.status === "IN_PROGRESS"
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.status === "COMPLETED"
  ).length;

  return (
    <main className="min-h-screen bg-linear-to-br from-blue-100 via-blue-50 to-indigo-100 px-4 py-8 sm:px-6 lg:px-8">

      <div className="mx-auto max-w-7xl">

        {/* Dashboard Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-700">
              Workspace Overview
            </p>

            <h1 className="text-3xl font-extrabold tracking-tight text-blue-950 sm:text-4xl">
              Task Management
            </h1>

            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Manage your tasks, track progress and stay productive.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 shadow-sm sm:self-auto">
            <span className="h-2.5 w-2.5 rounded-full bg-green-500" />

            <span className="text-sm font-semibold text-blue-800">
              Workspace Active
            </span>
          </div>

        </div>

        {/* Dashboard Summary Cards */}
        <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {/* Total Tasks */}
          <div className="group rounded-2xl border border-blue-100 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg">

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-500">
                  Total Matching Tasks
                </p>

                <h2 className="mt-3 text-3xl font-extrabold text-blue-950">
                  {totalTasksCount}
                </h2>

                <p className="mt-2 text-xs text-slate-400">
                  Tasks matching your current filters
                </p>
              </div>

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
                <svg
                  className="h-7 w-7"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5h6M9 3h6a2 2 0 0 1 2 2v1h2v15H5V6h2V5a2 2 0 0 1 2-2ZM9 12h6M9 16h6"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* In Progress */}
          <div className="group rounded-2xl border border-blue-100 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg">

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-500">
                  In Progress
                </p>

                <h2 className="mt-3 text-3xl font-extrabold text-blue-600">
                  {inProgressTasks}
                </h2>

                <p className="mt-2 text-xs text-slate-400">
                  On the current page
                </p>
              </div>

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
                <svg
                  className="h-7 w-7"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 7v5l3 2"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Completed */}
          <div className="group rounded-2xl border border-blue-100 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg">

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-500">
                  Completed
                </p>

                <h2 className="mt-3 text-3xl font-extrabold text-green-600">
                  {completedTasks}
                </h2>

                <p className="mt-2 text-xs text-slate-400">
                  On the current page
                </p>
              </div>

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-50 text-green-600">
                <svg
                  className="h-7 w-7"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m8 12 2.5 2.5L16 9"
                  />
                </svg>
              </div>
            </div>
          </div>

        </div>

        {/* Create / Edit Task Popup */}
        {isFormOpen && (
          <TaskForm
            formData={formData}
            setFormData={setFormData}
            onSubmit={
              editingTaskId
                ? handleUpdateTask
                : handleCreateTask
            }
            onCancel={handleCancelForm}
            submitting={submitting}
            isEditing={!!editingTaskId}
          />
        )}

        {/* All Tasks Section */}
        <div
          ref={taskListRef}
          className="scroll-mt-6 rounded-2xl border border-blue-100 bg-white p-5 shadow-md shadow-blue-100/60 sm:p-7"
        >

          {/* Section Header */}
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

            <div>
              <h2 className="text-xl font-bold text-blue-950">
                All Tasks
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                View and manage your tasks.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                handleCancelForm();
                setIsFormOpen(true);
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-blue-600 to-blue-800 px-5 py-3 text-sm font-bold text-white shadow-md shadow-blue-200 transition hover:-translate-y-0.5 hover:from-blue-700 hover:to-blue-900 hover:shadow-lg"
            >
              <span className="text-lg leading-none">+</span>
              Create Task
            </button>

          </div>

          {/* Search, Filters and Sorting */}
          <TaskFilters
            search={search}
            setSearch={setSearch}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            priorityFilter={priorityFilter}
            setPriorityFilter={setPriorityFilter}
            sortBy={sortBy}
            sortOrder={sortOrder}
            setSortBy={setSortBy}
            setSortOrder={setSortOrder}
            onClearFilters={handleClearFilters}
          />

          {/* Loading Message */}
          {loading && (
            <div className="flex items-center justify-center gap-3 py-12">
              <div className="h-6 w-6 animate-spin rounded-full border-2 border-blue-200 border-t-blue-700" />

              <p className="text-sm font-medium text-blue-700">
                Loading tasks...
              </p>
            </div>
          )}

          {/* Error Message */}
          {!loading && error && (
            <div className="rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-600">
              {error}
            </div>
          )}

          {/* Task List */}
          {!loading && !error && (
            <TaskList
              tasks={tasks}
              onEdit={handleEditClick}
              onDelete={handleDeleteTask}
            />
          )}

          {/* Pagination Controls */}
          {!loading && !error && totalTasksCount > 0 && (
            <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-blue-100 pt-6 sm:flex-row">

              <p className="text-sm text-slate-500">
                Showing{" "}
                <span className="font-semibold text-blue-950">
                  {(currentPage - 1) * tasksPerPage + 1}
                </span>
                {" - "}
                <span className="font-semibold text-blue-950">
                  {Math.min(currentPage * tasksPerPage, totalTasksCount)}
                </span>
                {" of "}
                <span className="font-semibold text-blue-950">
                  {totalTasksCount}
                </span>
                {" tasks"}
              </p>

              <div className="flex flex-wrap items-center gap-2">

                {/* Previous Button */}
                <button
                  type="button"
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="rounded-xl border border-blue-200 bg-white px-4 py-2.5 text-sm font-semibold text-blue-700 transition hover:border-blue-500 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Previous
                </button>

                {/* Page Numbers */}
                {Array.from(
                  { length: totalPages },
                  (_, index) => index + 1
                ).map((page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => handlePageChange(page)}
                    className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                      currentPage === page
                        ? "bg-blue-700 text-white shadow-md shadow-blue-200"
                        : "border border-blue-200 bg-white text-blue-700 hover:bg-blue-50"
                    }`}
                  >
                    {page}
                  </button>
                ))}

                {/* Next Button */}
                <button
                  type="button"
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="rounded-xl border border-blue-200 bg-white px-4 py-2.5 text-sm font-semibold text-blue-700 transition hover:border-blue-500 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                </button>

              </div>
            </div>
          )}

        </div>
      </div>

      {/* Custom Delete Confirmation Popup */}
      {taskToDelete && (
        <DeleteConfirmModal
          taskTitle={taskToDelete.title}
          onConfirm={confirmDeleteTask}
          onCancel={handleCancelDelete}
          deleting={deleting}
        />
      )}

      {/* Custom Success Popup */}
      {successMessage && (
        <SuccessModal
          message={successMessage}
          onClose={() => setSuccessMessage("")}
        />
      )}

      {/* Floating Contact Button */}
      <FloatingContactButton />

    </main>
  );
}
