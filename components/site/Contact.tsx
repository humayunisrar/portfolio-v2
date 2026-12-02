import { ArrowUpRight, CalendarDays, Download, Mail } from "lucide-react";
import { contact, site } from "@/lib/content";
import { ContactForm } from "./ContactForm";
import { Reveal } from "./Reveal";

const links = [
  { label: "LinkedIn", href: contact.linkedin },
  { label: "GitHub", href: contact.github },
  {
    label: "WhatsApp",
    href: `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(contact.whatsappMessage)}`,
  },
];

export function Contact() {
  return (
    <section id="contact" className="bg-ink px-5 pb-10 pt-24 text-paper md:px-10 md:pt-32">
      <div className="mx-auto max-w-7xl">
        <p className="eyebrow !text-paper/60">
          <span className="text-vermilion">05</span> &nbsp;/&nbsp; Contact
        </p>

        <Reveal>
          <h2 className="display mt-6 text-[clamp(3.5rem,10vw,9rem)] leading-[0.9]">
            Hiring? <br />
            <em className="text-vermilion">Let&apos;s talk.</em>
          </h2>
          <p className="mt-6 max-w-xl text-lg text-paper/70">
            I&apos;m looking for a full-time full-stack role. Send a message and you&apos;ll get a personal
            reply, or grab a time for an intro call.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <ContactForm />
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col gap-5 lg:col-span-5">
            <a
              href={contact.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start justify-between gap-6 rounded-2xl bg-vermilion p-8 text-white transition-transform duration-300 hover:-translate-y-1"
            >
              <span>
                <CalendarDays className="mb-6 size-8" aria-hidden />
                <span className="display block text-4xl leading-tight">Book an intro call</span>
                <span className="mt-2 block text-white/85">
                  Pick a time that suits you for a quick chat about the role.
                </span>
              </span>
              <ArrowUpRight
                className="size-7 shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                aria-hidden
              />
            </a>

            <a
              href={contact.resume}
              download
              className="group flex items-center justify-between gap-4 rounded-2xl border border-paper/15 p-6 transition-colors hover:border-paper/40"
            >
              <span className="flex items-center gap-4">
                <Download className="size-6 shrink-0 text-vermilion" aria-hidden />
                <span>
                  <span className="eyebrow block !text-paper/50">Resume</span>
                  <span className="block">Download PDF</span>
                </span>
              </span>
              <ArrowUpRight className="size-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </a>

            <a
              href={`mailto:${contact.email}`}
              className="group flex items-center justify-between gap-4 rounded-2xl border border-paper/15 p-6 transition-colors hover:border-paper/40"
            >
              <span className="flex min-w-0 items-center gap-4">
                <Mail className="size-6 shrink-0 text-vermilion" aria-hidden />
                <span className="min-w-0">
                  <span className="eyebrow block !text-paper/50">Email</span>
                  <span className="block truncate">{contact.email}</span>
                </span>
              </span>
              <ArrowUpRight className="size-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </a>

            <ul className="border-t border-paper/15">
              {links.map((l) => (
                <li key={l.label} className="border-b border-paper/15">
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between py-5 transition-colors hover:text-vermilion"
                  >
                    <span className="display text-3xl">{l.label}</span>
                    <ArrowUpRight className="size-6 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <footer className="mt-20 flex flex-wrap items-center justify-between gap-3 border-t border-paper/20 pt-6 font-mono text-xs uppercase tracking-[0.14em] text-paper/50">
          <span>© 2026 {site.name}</span>
          <span>Built with Next.js, React Bits &amp; shadcn/ui</span>
        </footer>
      </div>
    </section>
  );
}
