import { FaLinkedin, FaGithub } from "react-icons/fa";
import { HiArrowDownTray } from "react-icons/hi2";
import { CONTACT, SOCIALS, RESUME_URL, HERO } from "../constants";
import { useReveal } from "../hooks/useReveal";

const Contact = () => {
  const [ref, visible] = useReveal();

  return (
    <div className="pb-12 pt-20 md:pt-28">
      <div
        ref={ref}
        data-visible={visible}
        className="relative overflow-hidden rounded-card border border-line bg-bg-elevated/50 px-6 py-14 text-center md:px-12 md:py-20"
      >
        {/* Ambient blue wash to close on the signature. */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-40"
          style={{ background: "radial-gradient(40rem 12rem at 50% 0%, oklch(0.62 0.15 250 / 0.22), transparent 70%)" }}
          aria-hidden="true"
        />

        <p className="font-pixel text-xs uppercase tracking-widest text-blue">Let&apos;s talk</p>
        <h2 className="mx-auto mt-4 max-w-2xl font-display text-display-lg font-semibold text-ink-strong">
          Looking for someone who ships? Let&apos;s build together.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted">
          {HERO.availability}. The fastest way to reach me is LinkedIn — or grab my résumé and drop me a line.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a
            href={SOCIALS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-blue px-5 py-3 font-semibold text-bg transition-all duration-300 ease-out-expo hover:shadow-glow"
          >
            <FaLinkedin className="text-lg" />
            Connect on LinkedIn
          </a>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-line px-5 py-3 font-medium text-ink transition-all duration-300 ease-out-expo hover:border-blue hover:text-blue hover:shadow-glow-sm"
          >
            <HiArrowDownTray className="text-lg" />
            Download résumé
          </a>
        </div>

        <a
          href={`mailto:${CONTACT.email}`}
          className="mt-6 inline-block text-blue underline-offset-4 transition-colors hover:text-blue-bright hover:underline"
        >
          {CONTACT.email}
        </a>
      </div>

      {/* Footer */}
      <footer className="mt-12 flex flex-col items-center justify-between gap-4 text-sm text-muted sm:flex-row">
        <span className="font-pixel text-ink-strong">
          GL<span className="text-blue">_</span>
        </span>
        <p>
          Built by Gavin Liu · {CONTACT.location} · {new Date().getFullYear()}
        </p>
        <div className="flex items-center gap-4 text-lg">
          <a href={SOCIALS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="transition-colors hover:text-blue">
            <FaLinkedin />
          </a>
          <a href={SOCIALS.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="transition-colors hover:text-blue">
            <FaGithub />
          </a>
        </div>
      </footer>
    </div>
  );
};

export default Contact;
