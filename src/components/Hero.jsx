import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-scroll";
import { FaLinkedin } from "react-icons/fa";
import { HiArrowUpRight } from "react-icons/hi2";
import profilePic from "../assets/hero.jpg";
import { HERO, SOCIALS, RESUME_URL } from "../constants";

const Hero = () => {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.1, delayChildren: reduce ? 0 : 0.08 } },
  };
  const item = reduce
    ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 22 },
        show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } },
      };

  return (
    <div className="section-line grid items-center gap-10 py-16 md:min-h-[86vh] md:grid-cols-[1.1fr_0.9fr] md:gap-10 md:py-0">
      <motion.div variants={container} initial="hidden" animate="show" className="order-2 md:order-1">
        <motion.div variants={item}>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-bg-elevated px-3 py-1 font-pixel text-[10px] uppercase text-muted">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-blue" />
            </span>
            {HERO.availability}
          </span>
        </motion.div>

        <motion.h1 variants={item} className="mt-6 font-display text-display-xl font-extrabold text-ink-strong">
          Hi, I&apos;m {HERO.name}.
        </motion.h1>

        <motion.p variants={item} className="mt-3 font-display text-display-md font-semibold text-blue-ink">
          {HERO.tagline}
        </motion.p>

        <motion.p variants={item} className="mt-6 max-w-prose text-base leading-relaxed text-muted sm:text-lg">
          {HERO.blurb}
        </motion.p>

        <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-4">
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
            className="group inline-flex items-center gap-2 rounded-lg border border-line px-5 py-3 font-medium text-ink transition-all duration-300 ease-out-expo hover:border-blue hover:text-blue hover:shadow-glow-sm"
          >
            View résumé
            <HiArrowUpRight className="text-sm transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href={`mailto:${SOCIALS.email}`}
            className="px-1 py-3 font-medium text-muted underline-offset-4 transition-colors hover:text-blue-ink hover:underline"
          >
            Email me
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={reduce ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.85, delay: reduce ? 0 : 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="order-1 flex justify-center md:order-2 md:justify-end"
      >
        <div className="relative">
          {/* Pixel-corner frame accent + ambient glow — the Y2K seasoning. */}
          <div className="absolute -inset-5 -z-10 rounded-full bg-blue/20 blur-3xl" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-2xl border-2 border-line shadow-soft">
            <img
              src={profilePic}
              alt="Gavin Liu"
              width={420}
              height={520}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="h-auto w-52 object-cover sm:w-60 md:w-full md:max-w-sm"
            />
          </div>
          {/* Pixel tag pinned to the frame. */}
          <span className="absolute -bottom-3 -right-3 rounded-md bg-blue-btn px-2.5 py-1 font-pixel text-[10px] text-blue-contrast shadow-glow-sm">
            RPI &apos;26
          </span>
        </div>
      </motion.div>

      <Link
        to="experiences"
        smooth={true}
        duration={500}
        offset={-80}
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 cursor-pointer flex-col items-center gap-1 text-muted transition-colors hover:text-blue md:flex"
        aria-label="Scroll to experience"
      >
        <span className="font-pixel text-[10px] uppercase tracking-widest">scroll</span>
        <span className="animate-bounce">↓</span>
      </Link>
    </div>
  );
};

export default Hero;
