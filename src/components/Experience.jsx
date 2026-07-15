import { FaArrowRight } from "react-icons/fa";
import { EXPERIENCES } from "../constants";
import { useReveal } from "../hooks/useReveal";
import SectionHeading from "./SectionHeading";
import BrandMark from "./BrandMark";

const ExperienceRow = ({ exp, index, isLast }) => {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      data-visible={visible}
      style={{ transitionDelay: `${Math.min(index, 3) * 60}ms` }}
      className="relative grid gap-4 pb-12 pl-10 md:grid-cols-[160px_1fr] md:gap-8 md:pl-0"
    >
      {/* Spine + node (mobile keeps a left rail; desktop draws its own). */}
      <span
        className={`absolute left-[7px] top-2 w-px bg-line md:hidden ${isLast ? "h-0" : "h-full"}`}
        aria-hidden="true"
      />
      <span className="absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-blue bg-bg md:hidden" aria-hidden="true" />

      <div className="text-sm font-medium text-muted md:pt-1">{exp.year}</div>

      <div className="relative md:border-l md:border-line md:pb-2 md:pl-8">
        {/* Desktop node sits on the content column's left border. */}
        <span className="absolute -left-[7px] top-1.5 hidden h-3.5 w-3.5 rounded-full border-2 border-blue bg-bg md:block" aria-hidden="true" />

        <div className="flex items-start gap-4">
          <BrandMark logo={exp.logo} name={exp.company} />
          <div>
            <h3 className="font-display text-xl font-semibold text-ink-strong">{exp.role}</h3>
            <p className="text-sm font-semibold text-blue-ink">
              {exp.company}
              {exp.location && <span className="font-normal text-muted"> · {exp.location}</span>}
            </p>
          </div>
        </div>

        <p className="mt-4 max-w-prose leading-relaxed text-muted">{exp.description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {exp.technologies.map((tech) => (
            <span key={tech} className="rounded-md bg-surface px-2 py-1 font-pixel text-[10px] text-blue-ink">
              {tech}
            </span>
          ))}
        </div>

        {exp.live && (
          <a
            href={exp.live}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-ink underline-offset-4 hover:underline"
          >
            View the site I built
            <FaArrowRight className="text-xs transition-transform duration-300 ease-out-expo group-hover:translate-x-1" />
          </a>
        )}
      </div>
    </div>
  );
};

const Experience = () => {
  return (
    <div className="section-line py-20 md:py-28">
      <SectionHeading lead="Where I've shipped" title="Experience" />

      <div className="relative mt-12">
        {EXPERIENCES.map((exp, i) => (
          <ExperienceRow key={exp.company} exp={exp} index={i} isLast={i === EXPERIENCES.length - 1} />
        ))}
      </div>
    </div>
  );
};

export default Experience;
