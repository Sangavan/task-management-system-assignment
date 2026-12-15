
interface DeleteConfirmModalProps {
  taskTitle: string;
  onConfirm: () => void;
  onCancel: () => void;
  deleting: boolean;
}

export default function DeleteConfirmModal({
  taskTitle,
  onConfirm,
  onCancel,
  deleting,
}: DeleteConfirmModalProps) {
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !deleting) {
          onCancel();
        }
      }}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="delete-title"
        aria-describedby="delete-description"
        className="w-full max-w-md overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-2xl shadow-blue-950/20"
      >
        <div className="p-7 text-center">

          {/* Delete Icon */}
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-red-50 ring-8 ring-red-50/50">
            <svg
              className="h-8 w-8 text-red-600"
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
          </div>

          {/* Title */}
          <h2
            id="delete-title"
            className="text-2xl font-extrabold text-slate-900"
          >
            Delete Task?
          </h2>

          <p
            id="delete-description"
            className="mt-2 text-sm leading-6 text-slate-500"
          >
            Are you sure you want to delete this task?
            This action cannot be undone.
          </p>

          {/* Task Information */}
          <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50/70 p-4 text-left">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
              Selected Task
            </p>

            <p className="mt-2 break-words font-bold text-slate-800">
              {taskTitle}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row">

            <button
              type="button"
              onClick={onCancel}
              disabled={deleting}
              className="flex-1 rounded-xl border border-blue-200 bg-blue-50 px-5 py-3 text-sm font-bold text-blue-700 transition hover:bg-blue-100 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={onConfirm}
              disabled={deleting}
              className="flex-1 rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-red-200 transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {deleting ? "Deleting..." : "Delete Task"}
            </button>

          </div>
        </div>
      </div>
    </div>
  );
}
