
"use client";

import { useState, type SubmitEventHandler } from "react";

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit: SubmitEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      setSuccess(false);
      setMessage("Contact form configuration is missing.");
      return;
    }

    formData.set("access_key", accessKey);
    formData.set("from_name", "Task Management System");

    setLoading(true);
    setMessage("");
    setSuccess(false);

    try {
      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          body: formData,
          headers: {
            Accept: "application/json",
          },
        }
      );

      const result = await response.json();

      if (response.ok && result.success) {
        form.reset();
        setSuccess(true);
        setMessage("Message sent successfully!");
      } else {
        setSuccess(false);
        setMessage(
          result.message || "Unable to send your message."
        );
      }
    } catch (error) {
      console.error("Web3Forms error:", error);
      setSuccess(false);
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle =
    "w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm text-gray-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100";

  const labelStyle =
    "mb-1.5 block text-xs font-semibold text-gray-700";

  return (
    <div className="grid w-full overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl shadow-gray-200/60 md:grid-cols-[0.85fr_1.15fr]">

      {/* Left Information Panel */}
      <section className="relative flex flex-col justify-between overflow-hidden bg-linear-to-br from-blue-950 via-blue-900 to-blue-700 p-7 text-white sm:p-9">

        <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full border-25 border-white/5" />
        <div className="absolute -bottom-20 -left-16 h-48 w-48 rounded-full border-25 border-white/5" />

        <div className="relative z-10">
          <div className="mb-10 inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-3 py-2">
            <span className="text-lg">✓</span>
            <span className="text-xs font-bold tracking-wide">
              TASK MANAGEMENT SYSTEM
            </span>
          </div>

          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-blue-200">
            Contact & Support
          </p>

          <h1 className="max-w-xs text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Let's talk<span className="text-blue-300">.</span>
          </h1>

          <p className="mt-5 max-w-sm text-sm leading-7 text-blue-100">
            Have a question, suggestion, or feedback?
            We'd love to hear from you. Send us a message
            and we'll get back to you.
          </p>

          <div className="mt-9 space-y-5">

            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-xl">
                ✉
              </div>
              <div>
                <p className="text-sm font-semibold">Email Support</p>
                <p className="mt-1 text-xs text-blue-200">
                  Send us your questions
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-xl">
                💬
              </div>
              <div>
                <p className="text-sm font-semibold">Share Feedback</p>
                <p className="mt-1 text-xs text-blue-200">
                  Help us improve the system
                </p>
              </div>
            </div>

          </div>
        </div>

        <p className="relative z-10 mt-10 text-xs text-blue-200">
          Thank you for connecting with us.
        </p>
      </section>

      {/* Right Contact Form */}
      <section className="flex flex-col justify-center p-6 sm:p-9">

        <div className="mb-6">
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">
            Get in touch
          </h2>
          <p className="mt-1.5 text-sm text-gray-500">
            Complete the form and send us a message.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Honeypot spam protection */}
          <input
            type="checkbox"
            name="botcheck"
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
          />

          <div className="grid gap-4 sm:grid-cols-2">

            <div>
              <label htmlFor="contact-name" className={labelStyle}>
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                id="contact-name"
                type="text"
                name="name"
                required
                maxLength={100}
                placeholder="Your name"
                className={inputStyle}
              />
            </div>

            <div>
              <label htmlFor="contact-email" className={labelStyle}>
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                id="contact-email"
                type="email"
                name="email"
                required
                maxLength={254}
                placeholder="you@example.com"
                className={inputStyle}
              />
            </div>

          </div>

          <div>
            <label htmlFor="contact-subject" className={labelStyle}>
              Subject <span className="text-red-500">*</span>
            </label>
            <input
              id="contact-subject"
              type="text"
              name="subject"
              required
              maxLength={150}
              placeholder="What is this about?"
              className={inputStyle}
            />
          </div>

          <div>
            <label htmlFor="contact-message" className={labelStyle}>
              Your Message <span className="text-red-500">*</span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              minLength={5}
              maxLength={3000}
              rows={4}
              placeholder="Write your message here..."
              className={`${inputStyle} resize-none`}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition hover:bg-blue-700 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-blue-100 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                Sending...
              </>
            ) : (
              <>
                Send Message
                <span>→</span>
              </>
            )}
          </button>

          {message && (
            <div
              role="status"
              aria-live="polite"
              className={`rounded-lg border px-3 py-2.5 text-center text-xs font-medium ${
                success
                  ? "border-green-200 bg-green-50 text-green-700"
                  : "border-red-200 bg-red-50 text-red-700"
              }`}
            >
              {message}
            </div>
          )}

          <p className="text-center text-xs text-gray-400">
            Your information is used only to respond to your message.
          </p>

        </form>
      </section>
    </div>
  );
}
