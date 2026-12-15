
"use client";

import { useState } from "react";

interface TaskFiltersProps {
  search: string;
  setSearch: (value: string) => void;
  statusFilter: string;
  setStatusFilter: (value: string) => void;
  priorityFilter: string;
  setPriorityFilter: (value: string) => void;
  sortBy: string;
  sortOrder: string;
  setSortBy: (value: string) => void;
  setSortOrder: (value: string) => void;
  onClearFilters: () => void;
}

interface FilterOption {
  label: string;
  value: string;
  color?: string;
}

interface CustomFilterProps {
  label: string;
  value: string;
  options: FilterOption[];
  onChange: (value: string) => void;
}

function CustomFilter({
  label,
  value,
  options,
  onChange,
}: CustomFilterProps) {
  const [isOpen, setIsOpen] = useState(false);

  const selectedOption = options.find(
    (option) => option.value === value
  );

  return (
    <div className="relative min-w-0">
      <label className="text-sm font-semibold text-slate-700">
        {label}
      </label>

      {/* Dropdown Trigger */}
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        className={`mt-2 flex w-full items-center justify-between gap-2 rounded-xl border bg-white px-4 py-3 text-sm transition-all duration-200 ${
          isOpen
            ? "border-blue-500 ring-4 ring-blue-100"
            : "border-slate-200 hover:border-blue-300 hover:shadow-sm"
        }`}
      >
        <span className="flex min-w-0 items-center gap-2.5">
          {selectedOption?.color && (
            <span
              className={`h-2.5 w-2.5 shrink-0 rounded-full ${selectedOption.color}`}
            />
          )}

          <span className="truncate font-medium text-slate-700">
            {selectedOption?.label}
          </span>
        </span>

        <svg
          className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
            isOpen ? "rotate-180 text-blue-600" : ""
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

      {/* Custom Dropdown Menu */}
      {isOpen && (
        <>
          <button
            type="button"
            aria-label={`Close ${label} options`}
            className="fixed inset-0 z-40 cursor-default"
            onClick={() => setIsOpen(false)}
          />

          <div
            role="listbox"
            className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-slate-100 bg-white p-1.5 shadow-xl shadow-slate-300/50"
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
                  className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-sm transition-all duration-150 ${
                    isSelected
                      ? "bg-blue-50 font-semibold text-blue-700"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    {option.color && (
                      <span
                        className={`h-2.5 w-2.5 shrink-0 rounded-full ${option.color}`}
                      />
                    )}

                    <span className="truncate">
                      {option.label}
                    </span>
                  </span>

                  {isSelected && (
                    <svg
                      className="h-4 w-4 shrink-0 text-blue-600"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m5 12 4 4L19 6"
                      />
                    </svg>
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

export default function TaskFilters({
  search,
  setSearch,
  statusFilter,
  setStatusFilter,
  priorityFilter,
  setPriorityFilter,
  sortBy,
  sortOrder,
  setSortBy,
  setSortOrder,
  onClearFilters,
}: TaskFiltersProps) {
  const statusOptions: FilterOption[] = [
    { label: "All Statuses", value: "" },
    { label: "To Do", value: "TODO", color: "bg-slate-400" },
    { label: "In Progress", value: "IN_PROGRESS", color: "bg-blue-500" },
    { label: "Completed", value: "COMPLETED", color: "bg-green-500" },
  ];

  const priorityOptions: FilterOption[] = [
    { label: "All Priorities", value: "" },
    { label: "Low Priority", value: "LOW", color: "bg-green-500" },
    { label: "Medium Priority", value: "MEDIUM", color: "bg-amber-500" },
    { label: "High Priority", value: "HIGH", color: "bg-red-500" },
  ];

  const sortOptions: FilterOption[] = [
    { label: "Newest First", value: "createdAt-desc" },
    { label: "Oldest First", value: "createdAt-asc" },
    { label: "Earliest Due Date", value: "dueDate-asc" },
    { label: "Latest Due Date", value: "dueDate-desc" },
  ];

  const hasFilters =
    search !== "" ||
    statusFilter !== "" ||
    priorityFilter !== "" ||
    sortBy !== "createdAt" ||
    sortOrder !== "desc";

  return (
    <div className="mb-8 rounded-2xl border border-blue-100 bg-linear-to-br from-blue-50/80 to-indigo-50/50 p-5 sm:p-6">

      {/* Filter Header */}
      <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">

        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 5h16M7 12h10m-7 7h4"
              />
            </svg>
          </div>

          <div>
            <h3 className="text-base font-bold text-slate-800">
              Search & Filters
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              Quickly find and organize your tasks.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClearFilters}
          disabled={!hasFilters}
          className="inline-flex items-center justify-center gap-2 self-start rounded-lg border border-blue-100 bg-white px-4 py-2.5 text-sm font-semibold text-blue-700 shadow-sm transition hover:bg-blue-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-40 sm:self-auto"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 4v5h5M5.5 15a7 7 0 1 0 .5-7L4 9"
            />
          </svg>

          Clear Filters
        </button>
      </div>

      {/* Search and Filters */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

        {/* Search */}
        <div>
          <label className="text-sm font-semibold text-slate-700">
            Search Tasks
          </label>

          <div className="relative mt-2">
            <svg
              className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m16 16 4 4" />
            </svg>

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by task title..."
              className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 hover:border-blue-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            />
          </div>
        </div>

        {/* Status */}
        <CustomFilter
          label="Filter by Status"
          value={statusFilter}
          options={statusOptions}
          onChange={setStatusFilter}
        />

        {/* Priority */}
        <CustomFilter
          label="Filter by Priority"
          value={priorityFilter}
          options={priorityOptions}
          onChange={setPriorityFilter}
        />

        {/* Sorting */}
        <CustomFilter
          label="Sort Tasks"
          value={`${sortBy}-${sortOrder}`}
          options={sortOptions}
          onChange={(value) => {
            const [newSortBy, newSortOrder] = value.split("-");

            setSortBy(newSortBy);
            setSortOrder(newSortOrder);
          }}
        />

      </div>
    </div>
  );
}
