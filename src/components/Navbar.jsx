import { useEffect, useState } from "react";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { HiMenuAlt4, HiX } from "react-icons/hi";
import { Link } from "react-scroll";
import { NAV_LINKS, SOCIALS, RESUME_URL } from "../constants";

const NavItem = ({ to, label, onClick }) => (
  <Link
    to={to}
    spy={true}
    smooth={true}
    duration={500}
    offset={-80}
    activeClass="text-ink-strong"
    className="group relative cursor-pointer text-sm font-medium text-muted transition-colors hover:text-ink"
    onClick={onClick}
  >
    {label}
    {/* Active/hover underline in the signature blue. */}
    <span className="absolute -bottom-1 left-0 h-px w-0 bg-blue transition-all duration-300 ease-out-expo group-[.text-ink-strong]:w-full group-hover:w-full" />
  </Link>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile sheet is open.
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const close = () => setIsOpen(false);

  return (
    <header
      className={`sticky top-0 z-nav -mx-6 px-6 transition-colors duration-300 sm:-mx-8 sm:px-8 ${
        scrolled ? "border-b border-line/60 bg-bg/80 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between py-4" aria-label="Primary">
        {/* Wordmark — pixel accent as the Y2K seasoning. */}
        <Link
          to="home"
          smooth={true}
          duration={500}
          className="cursor-pointer font-pixel text-lg text-ink-strong transition-colors hover:text-blue"
          aria-label="Gavin Liu — home"
        >
          GL<span className="text-blue">_</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((l) => (
            <NavItem key={l.to} to={l.to} label={l.label} />
          ))}
        </div>

        {/* Desktop actions */}
        <div className="hidden items-center gap-4 md:flex">
          <div className="flex items-center gap-3 text-lg text-muted">
            <a
              href={SOCIALS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="transition-colors hover:text-blue"
            >
              <FaLinkedin />
            </a>
            <a
              href={SOCIALS.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="transition-colors hover:text-blue"
            >
              <FaGithub />
            </a>
          </div>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-line px-4 py-2 text-sm font-medium text-ink transition-all duration-300 ease-out-expo hover:border-blue hover:text-blue hover:shadow-glow-sm"
          >
            Résumé
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setIsOpen((v) => !v)}
          className="text-2xl text-ink md:hidden"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          {isOpen ? <HiX /> : <HiMenuAlt4 />}
        </button>
      </nav>

      {/* Mobile sheet */}
      {isOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-0 top-0 z-overlay flex flex-col bg-bg/95 backdrop-blur-lg md:hidden"
        >
          <div className="flex items-center justify-between px-6 py-4">
            <span className="font-pixel text-lg text-ink-strong">
              GL<span className="text-blue">_</span>
            </span>
            <button onClick={close} className="text-2xl text-ink" aria-label="Close menu">
              <HiX />
            </button>
          </div>
          <div className="flex flex-1 flex-col items-center justify-center gap-8">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                spy={true}
                smooth={true}
                duration={500}
                offset={-80}
                activeClass="text-blue"
                className="cursor-pointer font-display text-2xl text-ink transition-colors hover:text-blue"
                onClick={close}
              >
                {l.label}
              </Link>
            ))}
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 rounded-lg bg-blue px-6 py-3 font-medium text-bg"
              onClick={close}
            >
              Download résumé
            </a>
            <div className="mt-2 flex items-center gap-6 text-2xl text-muted">
              <a href={SOCIALS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-blue">
                <FaLinkedin />
              </a>
              <a href={SOCIALS.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-blue">
                <FaGithub />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
