import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-scroll";
import { FaLinkedin, FaArrowRight } from "react-icons/fa";
import { HiArrowDownTray } from "react-icons/hi2";
import profilePic from "../assets/hero.jpg";
import { HERO, SOCIALS, RESUME_URL } from "../constants";

const Hero = () => {
  const reduce = useReducedMotion();

  // One quiet entrance: a short upward fade, staggered. Reduced motion → no
  // transform/opacity animation at all (content is simply present).
  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduce ? 0 : 0.12, delayChildren: reduce ? 0 : 0.1 },
    },
  };
  const item = reduce
    ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 24 },
        show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
      };

  return (
    <div className="section-line relative grid items-center gap-12 py-20 md:min-h-[88vh] md:grid-cols-[1.15fr_0.85fr] md:gap-8 md:py-0">
      {/* Left: the pitch */}
      <motion.div variants={container} initial="hidden" animate="show" className="order-2 md:order-1">
        <motion.div variants={item}>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-bg-elevated px-3 py-1 text-xs font-medium text-muted">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-blue" />
            </span>
            {HERO.availability}
          </span>
        </motion.div>

        <motion.h1
          variants={item}
          className="mt-6 font-display text-display-xl font-semibold text-ink-strong"
        >
          {HERO.name}
        </motion.h1>

        <motion.p variants={item} className="mt-3 text-display-md font-medium text-blue">
          {HERO.tagline}
        </motion.p>

        <motion.p variants={item} className="mt-6 max-w-prose text-base leading-relaxed text-muted sm:text-lg">
          {HERO.blurb}
        </motion.p>

        <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
          <a
            href={SOCIALS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-lg bg-blue px-5 py-3 font-semibold text-bg transition-all duration-300 ease-out-expo hover:shadow-glow"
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
            Résumé
          </a>
          <a
            href={`mailto:${SOCIALS.email}`}
            className="inline-flex items-center gap-1.5 px-1 py-3 font-medium text-muted underline-offset-4 transition-colors hover:text-ink hover:underline"
          >
            Email me
          </a>
        </motion.div>
      </motion.div>

      {/* Right: portrait, lit by the signature blue */}
      <motion.div
        initial={reduce ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: reduce ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="order-1 flex justify-center md:order-2 md:justify-end"
      >
        <div className="relative">
          {/* Ambient glow behind the portrait. */}
          <div className="absolute -inset-6 -z-10 rounded-full bg-blue-deep/25 blur-3xl" aria-hidden="true" />
          <div className="overflow-hidden rounded-2xl border border-line/80 shadow-glow-sm">
            <img
              src={profilePic}
              alt="Gavin Liu"
              width={420}
              height={520}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="h-auto w-56 object-cover sm:w-64 md:w-full md:max-w-sm"
            />
          </div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <Link
        to="about"
        smooth={true}
        duration={500}
        offset={-80}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 cursor-pointer flex-col items-center gap-1 text-muted transition-colors hover:text-blue md:flex"
        aria-label="Scroll to about"
      >
        <span className="font-pixel text-[10px] uppercase tracking-widest">scroll</span>
        <FaArrowRight className="rotate-90 animate-bounce text-xs" />
      </Link>
    </div>
  );
};

export default Hero;
