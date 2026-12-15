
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

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

export default function TaskCard({
  task,
  onEdit,
  onDelete,
}: TaskCardProps) {
  const statusStyles = {
    TODO: "bg-slate-100 text-slate-700 ring-slate-200",
    IN_PROGRESS: "bg-blue-50 text-blue-700 ring-blue-100",
    COMPLETED: "bg-green-50 text-green-700 ring-green-100",
  };

  const priorityStyles = {
    LOW: "bg-green-50 text-green-700 ring-green-100",
    MEDIUM: "bg-amber-50 text-amber-700 ring-amber-100",
    HIGH: "bg-red-50 text-red-700 ring-red-100",
  };

  const statusLabels = {
    TODO: "TO DO",
    IN_PROGRESS: "IN PROGRESS",
    COMPLETED: "COMPLETED",
  };

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl">

      {/* Left Accent Line */}
      <div className="absolute bottom-0 left-0 top-0 w-1 bg-gradient-to-b from-blue-500 to-indigo-500 opacity-70 transition group-hover:opacity-100" />

      <div className="flex flex-col gap-5 p-5 pl-6 sm:p-6 sm:pl-7 sm:flex-row sm:items-center sm:justify-between">

        {/* Task Information */}
        <div className="min-w-0 flex-1">

          {/* Title and Description */}
          <div>
            <h3 className="text-lg font-bold tracking-tight text-slate-800 transition group-hover:text-blue-700">
              {task.title}
            </h3>

            <p className="mt-1 text-sm leading-6 text-slate-500">
              {task.description}
            </p>
          </div>

          {/* Status and Priority */}
          <div className="mt-4 flex flex-wrap items-center gap-2">

            <span
              className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold ring-1 ring-inset ${statusStyles[task.status]}`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              {statusLabels[task.status]}
            </span>

            <span
              className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold ring-1 ring-inset ${priorityStyles[task.priority]}`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              {task.priority} PRIORITY
            </span>

          </div>

          {/* Dates */}
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-500">

            <span className="inline-flex items-center gap-1.5">
              <svg
                className="h-4 w-4 text-blue-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M16 3v4M8 3v4M3 11h18" />
              </svg>

              <span className="font-semibold text-slate-600">
                Due:
              </span>

              {new Date(task.dueDate).toLocaleDateString()}
            </span>

            <span className="inline-flex items-center gap-1.5">
              <svg
                className="h-4 w-4 text-slate-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>

              <span className="font-semibold text-slate-600">
                Created:
              </span>

              {new Date(task.createdAt).toLocaleDateString()}
            </span>

          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex shrink-0 items-center gap-2">

          <button
            type="button"
            onClick={() => onEdit(task)}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm font-bold text-blue-700 transition hover:border-blue-600 hover:bg-blue-600 hover:text-white"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m16 4 4 4M4 20l4-.8L19 8a2.1 2.1 0 0 0-3-3L5 16l-1 4Z"
              />
            </svg>

            Edit
          </button>

          <button
            type="button"
            onClick={() => onDelete(task.id)}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-bold text-red-600 transition hover:border-red-600 hover:bg-red-600 hover:text-white"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 7h16M10 11v6m4-6v6M5 7l1 14h12l1-14M9 7V4h6v3"
              />
            </svg>

            Delete
          </button>

        </div>

      </div>
    </div>
  );
}
