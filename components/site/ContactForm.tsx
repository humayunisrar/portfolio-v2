"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Check } from "lucide-react";
import { contact, projectTypes } from "@/lib/content";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "w-full rounded-lg border border-paper/20 bg-paper/[0.04] px-4 py-3 text-base text-paper placeholder:text-paper/35 outline-none transition-colors focus:border-vermilion focus:bg-paper/[0.07]";
const label = "mb-2 block font-mono text-xs uppercase tracking-[0.16em] text-paper/60";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = new FormData(form);
    try {
      // Posts to the static copy of the form so Netlify registers the submission.
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
      });
      if (!res.ok) throw new Error("bad status");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form
      name="contact"
      method="POST"
      onSubmit={onSubmit}
      className="rounded-2xl border border-paper/15 bg-paper/[0.03] p-6 md:p-10"
    >
      <input type="hidden" name="form-name" value="contact" />
      <p className="hidden">
        <label>
          Don&apos;t fill this out: <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className={label}>Name</span>
          <input name="name" required autoComplete="name" placeholder="Your name" className={field} />
        </label>
        <label className="block">
          <span className={label}>Email</span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            className={field}
          />
        </label>
      </div>

      <label className="mt-5 block">
        <span className={label}>I&apos;m reaching out about</span>
        <select name="project-type" defaultValue={projectTypes[0]} className={field}>
          {projectTypes.map((t) => (
            <option key={t} value={t} className="bg-ink text-paper">
              {t}
            </option>
          ))}
        </select>
      </label>

      <label className="mt-5 block">
        <span className={label}>Message</span>
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Role, company, timeline, anything that helps me reply well..."
          className={`${field} resize-none`}
        />
      </label>

      <motion.button
        type="submit"
        disabled={status === "sending"}
        whileTap={{ scale: 0.98 }}
        className="mt-7 inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-vermilion px-8 text-base font-medium text-white transition-colors hover:bg-paper hover:text-ink disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : "Send message"}
        {status !== "sending" && <ArrowUpRight className="size-5" aria-hidden />}
      </motion.button>

      <div aria-live="polite" className="min-h-6">
        <AnimatePresence mode="wait">
          {status === "sent" && (
            <motion.p
              key="sent"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-4 flex items-center gap-2 text-paper"
            >
              <Check className="size-4 text-vermilion" aria-hidden /> Thanks, got it. You&apos;ll get a
              personal reply soon.
            </motion.p>
          )}
          {status === "error" && (
            <motion.p
              key="error"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-4 text-paper/80"
            >
              Something went wrong. Email me directly at{" "}
              <a className="text-vermilion underline" href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
              .
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}
