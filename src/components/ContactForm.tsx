"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { sendContact } from "@/lib/actions";

const segments = ["Individual", "Enterprise", "Healthcare", "Government"];
const ease = [0.22, 0.61, 0.36, 1] as const;

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [segment, setSegment] = useState(segments[1]);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setPending(true);
    const formData = new FormData(e.currentTarget);
    formData.set("segment", segment);
    try {
      const result = await sendContact(formData);
      if (result.ok) {
        setSubmitted(true);
      } else {
        setError(result.error);
      }
    } catch {
      setError(
        "Something went wrong. Please try again or email hello@vellon.ca."
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="rounded-[28px] bg-surface p-6 sm:p-10">
      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="flex min-h-[380px] flex-col justify-center"
          >
                        <h3 className="display text-[1.9rem] leading-tight">
              Message received.
            </h3>
            <p className="mt-4 max-w-[36ch] text-pretty text-[0.9375rem] leading-relaxed text-fg-2">
              Thank you for reaching out &mdash; we&rsquo;ll be in touch.
            </p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            exit={{ opacity: 0 }}
            className="space-y-7"
          >
            <fieldset>
              <legend className="mb-3 text-[0.875rem] font-medium text-fg">I&rsquo;m reaching out as</legend>
              <div className="flex flex-wrap gap-2">
                {segments.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSegment(s)}
                    aria-pressed={segment === s}
                    className={`min-h-[40px] rounded-full border px-4 text-sm transition-colors ${
                      segment === s
                        ? "border-fg bg-fg font-semibold text-white"
                        : "border-rule-2 bg-white text-fg-2 hover:border-fg hover:text-fg"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="grid gap-7 sm:grid-cols-2">
              <Field label="Name" name="name" placeholder="Jane Doe" />
              <Field
                label="Email"
                name="email"
                type="email"
                placeholder="jane@company.com"
              />
            </div>

            <Field
              label="Organisation"
              name="org"
              placeholder="Optional"
              required={false}
            />

            <div>
              <label
                htmlFor="message"
                className="mb-2 block text-[0.875rem] font-medium text-fg"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                placeholder="Tell us what you're working on…"
                className="field resize-none"
              />
            </div>

            {/* Honeypot — hidden from humans, catches bots */}
            <input
              type="text"
              name="company_website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute left-[-9999px] h-0 w-0 opacity-0"
            />

            {error && (
              <p role="alert" className="rounded-[12px] border border-[#e5b4b4] bg-white px-4 py-3 text-sm text-[#a32222]">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={pending}
              className="btn btn-dark"
            >
              {pending ? "Sending…" : "Send message"}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required = true,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-[0.875rem] font-medium text-fg">
        {label}
      </label>
      <input
        id={name}
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="field"
      />
    </div>
  );
}
