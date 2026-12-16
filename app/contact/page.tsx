
import Link from "next/link";
import ContactForm from "@/components/tasks/ContactForm";

export default function ContactPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-6 sm:px-6">

      <div className="w-full max-w-5xl">

        {/* Back to Dashboard */}
        <Link
          href="/tasks"
          className="mb-5 inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-100 hover:text-blue-900"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 19l-7-7 7-7"
            />
          </svg>

          Back to Dashboard
        </Link>

        <ContactForm />

      </div>
    </main>
  );
}
