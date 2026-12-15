
"use client";

import { useEffect } from "react";

interface SuccessModalProps {
  message: string;
  onClose: () => void;
}

export default function SuccessModal({
  message,
  onClose,
}: SuccessModalProps) {

  // Automatically close the popup after 2.5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 1500);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm">

      <div
        role="status"
        aria-live="polite"
        className="w-full max-w-sm animate-[fadeIn_0.3s_ease-out] overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-2xl shadow-blue-950/20"
      >
        <div className="p-7 text-center">

          {/* Success Icon */}
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-50 ring-8 ring-green-50/60">

            <svg
              className="h-9 w-9 text-green-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m5 12 4 4L19 6"
              />
            </svg>

          </div>

          {/* Success Title */}
          <h2 className="text-2xl font-extrabold text-slate-900">
            Success!
          </h2>

          {/* Success Message */}
          <p className="mt-3 text-sm leading-6 text-slate-500">
            {message}
          </p>

          {/* Information */}
          <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50/70 p-3">
            <p className="text-sm font-medium text-blue-700">
              Your changes have been saved successfully.
            </p>
          </div>

          {/* Automatic closing indicator */}
          <p className="mt-5 text-xs text-slate-400">
            This message will close automatically.
          </p>

        </div>
      </div>
    </div>
  );
}
