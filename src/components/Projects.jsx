import { FaGithub } from "react-icons/fa";
import { HiArrowTopRightOnSquare } from "react-icons/hi2";
import { PROJECTS } from "../constants";
import { useReveal } from "../hooks/useReveal";
import SectionHeading from "./SectionHeading";
import BrandMark from "./BrandMark";

// A designed stand-in for projects without a screenshot — a faint pixel grid
// with the project's initial, never a blank rectangle.
const ProjectPlaceholder = ({ title }) => (
  <div
    className="relative flex h-full min-h-[180px] w-full items-center justify-center overflow-hidden bg-bg-elevated"
    aria-hidden="true"
  >
    <div
      className="absolute inset-0 opacity-[0.35]"
      style={{
        backgroundImage:
          "linear-gradient(oklch(0.82 0.13 240 / 0.12) 1px, transparent 1px), linear-gradient(90deg, oklch(0.82 0.13 240 / 0.12) 1px, transparent 1px)",
        backgroundSize: "22px 22px",
      }}
    />
    <div
      className="absolute -inset-8"
      style={{ background: "radial-gradient(circle at center, oklch(0.62 0.15 250 / 0.25), transparent 60%)" }}
    />
    <span className="relative font-pixel text-5xl text-blue/70">{title.charAt(0)}</span>
  </div>
);

const ProjectLinks = ({ demo, repo }) => {
  if (!demo && !repo) return null;
  return (
    <div className="mt-5 flex flex-wrap items-center gap-4">
      {demo && (
        <a
          href={demo}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 rounded-lg bg-blue-btn px-4 py-2 text-sm font-semibold text-blue-contrast transition-all duration-300 ease-out-expo hover:shadow-glow"
        >
          Try the live demo
          <HiArrowTopRightOnSquare className="text-sm" />
        </a>
      )}
      {repo && (
        <a
          href={repo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-blue"
        >
          <FaGithub className="text-base" />
          View code
        </a>
      )}
    </div>
  );
};

const TechRow = ({ technologies }) => (
  <div className="mt-4 flex flex-wrap gap-2">
    {technologies.map((tech) => (
      <span key={tech} className="rounded-md bg-surface px-2 py-1 font-pixel text-[10px] text-blue-ink">
        {tech}
      </span>
    ))}
  </div>
);

// Featured project: wide, image/placeholder beside the detail.
const FeaturedProject = ({ project }) => {
  const [ref, visible] = useReveal();
  return (
    <article
      ref={ref}
      data-visible={visible}
      className="group overflow-hidden rounded-card border border-line bg-bg-elevated/40 transition-colors duration-500 hover:border-blue/50 md:grid md:grid-cols-2"
    >
      <div className="relative overflow-hidden border-b border-line md:border-b-0 md:border-r">
        {project.image ? (
          <img src={project.image} alt={`${project.title} preview`} className="h-full w-full object-cover" loading="lazy" decoding="async" />
        ) : (
          <ProjectPlaceholder title={project.title} />
        )}
        <span className="absolute left-4 top-4 rounded-full bg-blue-btn px-2.5 py-1 font-pixel text-[10px] uppercase text-blue-contrast">
          Featured
        </span>
      </div>
      <div className="p-6 md:p-8">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-display text-2xl font-semibold text-ink-strong">{project.title}</h3>
          <span className="shrink-0 text-xs text-muted">{project.year}</span>
        </div>
        {project.tagline && <p className="mt-1 text-blue">{project.tagline}</p>}
        <p className="mt-4 leading-relaxed text-muted">{project.description}</p>
        <TechRow technologies={project.technologies} />
        <ProjectLinks demo={project.demo} repo={project.repo} />
      </div>
    </article>
  );
};

const ProjectCard = ({ project, index }) => {
  const [ref, visible] = useReveal();
  return (
    <article
      ref={ref}
      data-visible={visible}
      style={{ transitionDelay: `${index * 80}ms` }}
      className="group flex flex-col overflow-hidden rounded-card border border-line bg-bg-elevated/40 transition-colors duration-500 hover:border-blue/50"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} preview`}
            className="h-full w-full object-cover transition-transform duration-500 ease-out-expo group-hover:scale-[1.03]"
            loading="lazy"
            decoding="async"
          />
        ) : (
          <ProjectPlaceholder title={project.title} />
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3">
          {project.logo && <BrandMark logo={project.logo} name={project.title} size={32} />}
          <div className="flex flex-1 items-baseline justify-between gap-3">
            <h3 className="font-display text-xl font-semibold text-ink-strong">{project.title}</h3>
            <span className="shrink-0 text-xs text-muted">{project.year}</span>
          </div>
        </div>
        {project.tagline && <p className="mt-1 text-sm text-blue">{project.tagline}</p>}
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>
        <TechRow technologies={project.technologies} />
        <ProjectLinks demo={project.demo} repo={project.repo} />
      </div>
    </article>
  );
};

const Projects = () => {
  const featured = PROJECTS.filter((p) => p.featured);
  const rest = PROJECTS.filter((p) => !p.featured);

  return (
    <div className="section-line py-20 md:py-28">
      <SectionHeading lead="Things I've built" title="Projects" />

      <div className="mt-12 space-y-8">
        {featured.map((p) => (
          <FeaturedProject key={p.title} project={p} />
        ))}

        <div className="grid gap-8 sm:grid-cols-2">
          {rest.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
