
"use client";

import { useState } from "react";

interface TaskFormData {
  title: string;
  description: string;
  status: string;
  priority: string;
  dueDate: string;
}

interface TaskFormProps {
  formData: TaskFormData;
  setFormData: (data: TaskFormData) => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  onCancel: () => void;
  submitting: boolean;
  isEditing: boolean;
}

interface CustomSelectProps {
  label: string;
  value: string;
  options: { label: string; value: string; color: string }[];
  onChange: (value: string) => void;
}

function CustomSelect({
  label,
  value,
  options,
  onChange,
}: CustomSelectProps) {
  const [isOpen, setIsOpen] = useState(false);

  const selectedOption = options.find(
    (option) => option.value === value
  );

  return (
    <div className="relative">
      <label className="text-sm font-semibold text-slate-700">
        {label}
      </label>

      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        className={`mt-2 flex w-full items-center justify-between rounded-xl border bg-slate-50 px-4 py-3 text-sm transition-all ${
          isOpen
            ? "border-blue-500 bg-white ring-4 ring-blue-100"
            : "border-slate-200 hover:border-blue-300"
        }`}
      >
        <span className="flex items-center gap-2 font-medium text-slate-700">
          <span className={`h-2.5 w-2.5 rounded-full ${selectedOption?.color}`} />
          {selectedOption?.label}
        </span>

        <svg
          className={`h-4 w-4 text-slate-500 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m6 9 6 6 6-6"
          />
        </svg>
      </button>

      {isOpen && (
        <>
          <button
            type="button"
            aria-label={`Close ${label} options`}
            className="fixed inset-0 z-20 cursor-default"
            onClick={() => setIsOpen(false)}
          />

          <div
            role="listbox"
            className="absolute left-0 right-0 top-full z-30 mt-2 rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl"
          >
            {options.map((option) => {
              const isSelected = option.value === value;

              return (
                <button
                  key={option.value}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    onChange(option.value);
                    setIsOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm transition ${
                    isSelected
                      ? "bg-blue-50 font-semibold text-blue-700"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className={`h-2.5 w-2.5 rounded-full ${option.color}`} />
                    {option.label}
                  </span>

                  {isSelected && (
                    <span className="font-bold text-blue-600">✓</span>
                  )}
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

// Custom Date Picker
function CustomDatePicker({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  const today = new Date();

  const parseDate = (date: string) => {
    if (!date) return null;

    const [year, month, day] = date.split("-").map(Number);

    if (!year || !month || !day) return null;

    return new Date(year, month - 1, day);
  };

  const selectedDate = parseDate(value);

  const [isOpen, setIsOpen] = useState(false);
  const [displayMonth, setDisplayMonth] = useState(
    selectedDate
      ? new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1)
      : new Date(today.getFullYear(), today.getMonth(), 1)
  );

  const year = displayMonth.getFullYear();
  const month = displayMonth.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const days = Array.from(
    { length: firstDay + daysInMonth },
    (_, index) => index < firstDay ? null : index - firstDay + 1
  );

  const formatDate = (date: Date) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");

    return `${y}-${m}-${d}`;
  };

  const isSameDay = (a: Date, b: Date) =>
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();

  const changeMonth = (amount: number) => {
    setDisplayMonth(new Date(year, month + amount, 1));
  };

  return (
    <div className="relative">
      <label className="text-sm font-semibold text-slate-700">
        Due Date
      </label>

      {/* Date Input */}
      <div className="relative mt-2">
        <input
          type="text"
          required
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onClick={() => setIsOpen(true)}
          placeholder="Select a due date"
          className="w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 pr-12 text-sm text-slate-800 outline-none transition hover:border-blue-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
        />

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Open calendar"
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-blue-600 transition hover:bg-blue-50"
        >
          <svg
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <rect x="3" y="5" width="18" height="16" rx="2" />
            <path d="M16 3v4M8 3v4M3 11h18" />
          </svg>
        </button>
      </div>

      {/* Calendar Popup */}
      {isOpen && (
        <>
          <button
            type="button"
            aria-label="Close calendar"
            className="fixed inset-0 z-30 cursor-default"
            onClick={() => setIsOpen(false)}
          />

          <div className="absolute bottom-full left-0 z-40 mb-2 w-[min(320px,calc(100vw-40px))] rounded-2xl border border-slate-100 bg-white p-4 shadow-2xl shadow-slate-300/60">

            {/* Calendar Header */}
            <div className="mb-4 flex items-center justify-between">

              <div>
                <h3 className="font-bold text-slate-800">
                  {displayMonth.toLocaleDateString("en-US", {
                    month: "long",
                    year: "numeric",
                  })}
                </h3>

                <p className="mt-0.5 text-xs text-slate-400">
                  Choose your task deadline
                </p>
              </div>

              <div className="flex gap-1">
                <button
                  type="button"
                  onClick={() => changeMonth(-1)}
                  aria-label="Previous month"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
                >
                  ‹
                </button>

                <button
                  type="button"
                  onClick={() => changeMonth(1)}
                  aria-label="Next month"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
                >
                  ›
                </button>
              </div>
            </div>

            {/* Week Days */}
            <div className="mb-2 grid grid-cols-7 text-center">
              {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => (
                <div
                  key={day}
                  className="py-2 text-xs font-semibold text-slate-400"
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Dates */}
            <div className="grid grid-cols-7 gap-y-1 text-center">
              {days.map((day, index) => {
                if (day === null) {
                  return <div key={`empty-${index}`} />;
                }

                const date = new Date(year, month, day);
                const dateValue = formatDate(date);
                const isSelected = value === dateValue;
                const isToday = isSameDay(date, today);

                return (
                  <button
                    key={dateValue}
                    type="button"
                    onClick={() => {
                      onChange(dateValue);
                      setIsOpen(false);
                    }}
                    className={`mx-auto flex h-9 w-9 items-center justify-center rounded-xl text-sm transition ${
                      isSelected
                        ? "bg-blue-600 font-bold text-white shadow-md shadow-blue-200"
                        : isToday
                          ? "border border-blue-300 font-semibold text-blue-600 hover:bg-blue-50"
                          : "text-slate-700 hover:bg-blue-50 hover:text-blue-700"
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>

            {/* Calendar Footer */}
            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">

              <button
                type="button"
                onClick={() => {
                  onChange("");
                  setIsOpen(false);
                }}
                className="text-xs font-semibold text-slate-500 transition hover:text-red-500"
              >
                Clear date
              </button>

              <button
                type="button"
                onClick={() => {
                  onChange(formatDate(today));
                  setDisplayMonth(
                    new Date(today.getFullYear(), today.getMonth(), 1)
                  );
                  setIsOpen(false);
                }}
                className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-600 transition hover:bg-blue-100"
              >
                Today
              </button>

            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default function TaskForm({
  formData,
  setFormData,
  onSubmit,
  onCancel,
  submitting,
  isEditing,
}: TaskFormProps) {
  const inputStyles =
    "mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 hover:border-blue-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100";

  const labelStyles = "text-sm font-semibold text-slate-700";

  const statusOptions = [
    { label: "To Do", value: "TODO", color: "bg-slate-400" },
    { label: "In Progress", value: "IN_PROGRESS", color: "bg-blue-500" },
    { label: "Completed", value: "COMPLETED", color: "bg-green-500" },
  ];

  const priorityOptions = [
    { label: "Low Priority", value: "LOW", color: "bg-green-500" },
    { label: "Medium Priority", value: "MEDIUM", color: "bg-amber-500" },
    { label: "High Priority", value: "HIGH", color: "bg-red-500" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-md">
      <div className="w-full max-w-xl overflow-visible rounded-3xl bg-white shadow-2xl">

        {/* Header */}
        <div className="relative overflow-hidden rounded-t-3xl bg-linear-to-r from-blue-700 via-blue-600 to-indigo-600 px-6 py-5">
          <div className="absolute -right-10 -top-16 h-40 w-40 rounded-full bg-white/10" />

          <div className="relative flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 text-2xl text-white">
                {isEditing ? "✎" : "+"}
              </div>

              <div>
                <h2 className="text-xl font-bold text-white">
                  {isEditing ? "Edit Task" : "Create New Task"}
                </h2>
                <p className="mt-1 text-xs text-blue-100">
                  {isEditing
                    ? "Update your task details"
                    : "Organize your work and stay productive"}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onCancel}
              disabled={submitting}
              aria-label="Close popup"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-2xl text-white transition hover:bg-white/30 disabled:opacity-50"
            >
              &times;
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={onSubmit} className="space-y-4 rounded-b-3xl p-6">

          <div>
            <label className={labelStyles}>Task Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              placeholder="Enter task title"
              className={inputStyles}
              required
            />
          </div>

          <div>
            <label className={labelStyles}>Description</label>
            <textarea
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              placeholder="Write a short description..."
              rows={2}
              className={inputStyles}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <CustomSelect
              label="Status"
              value={formData.status}
              options={statusOptions}
              onChange={(value) =>
                setFormData({ ...formData, status: value })
              }
            />

            <CustomSelect
              label="Priority"
              value={formData.priority}
              options={priorityOptions}
              onChange={(value) =>
                setFormData({ ...formData, priority: value })
              }
            />
          </div>

          <CustomDatePicker
            value={formData.dueDate}
            onChange={(value) =>
              setFormData({ ...formData, dueDate: value })
            }
          />

          <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
            <button
              type="button"
              onClick={onCancel}
              disabled={submitting}
              className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={submitting}
              className="rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-0.5 hover:from-blue-700 hover:to-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {submitting
                ? "Saving..."
                : isEditing
                  ? "Save Changes"
                  : "Create Task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
