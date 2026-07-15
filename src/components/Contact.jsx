import { FaLinkedin, FaGithub } from "react-icons/fa";
import { HiArrowUpRight } from "react-icons/hi2";
import { CONTACT, SOCIALS, RESUME_URL } from "../constants";
import { useReveal } from "../hooks/useReveal";

const Contact = () => {
  const [ref, visible] = useReveal();

  return (
    <div className="pb-12 pt-20 md:pt-28">
      <div
        ref={ref}
        data-visible={visible}
        className="relative overflow-hidden rounded-card border border-line bg-bg-elevated/60 px-6 py-14 text-center shadow-soft md:px-12 md:py-20"
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-40"
          style={{ background: "radial-gradient(40rem 12rem at 50% 0%, oklch(0.62 0.17 250 / 0.18), transparent 70%)" }}
          aria-hidden="true"
        />

        <p className="font-pixel text-xs uppercase tracking-widest text-blue-ink">Say hi</p>
        <h2 className="mx-auto mt-4 max-w-2xl font-display text-display-lg font-bold text-ink-strong">
          Let&apos;s talk.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted">
          I&apos;m always up for a good conversation about software, a role, or a project. LinkedIn&apos;s the quickest way to reach me — or take a look at my résumé and drop me an email.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a
            href={SOCIALS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-btn px-5 py-3 font-semibold text-blue-contrast transition-all duration-300 ease-out-expo hover:shadow-glow"
          >
            <FaLinkedin className="text-lg" />
            Connect on LinkedIn
          </a>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-lg border border-line px-5 py-3 font-medium text-ink transition-all duration-300 ease-out-expo hover:border-blue hover:text-blue-ink hover:shadow-glow-sm"
          >
            View résumé
            <HiArrowUpRight className="text-sm transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <a
          href={`mailto:${CONTACT.email}`}
          className="mt-6 inline-block font-medium text-blue-ink underline-offset-4 transition-colors hover:underline"
        >
          {CONTACT.email}
        </a>
      </div>

      <footer className="mt-12 flex flex-col items-center justify-between gap-4 text-sm text-muted sm:flex-row">
        <span className="font-pixel text-ink-strong">
          GL<span className="text-blue-ink">_</span>
        </span>
        <p>Built by Gavin Liu · {CONTACT.location} · {new Date().getFullYear()}</p>
        <div className="flex items-center gap-4 text-lg">
          <a href={SOCIALS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="transition-colors hover:text-blue-ink">
            <FaLinkedin />
          </a>
          <a href={SOCIALS.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="transition-colors hover:text-blue-ink">
            <FaGithub />
          </a>
        </div>
      </footer>
    </div>
  );
};

export default Contact;
