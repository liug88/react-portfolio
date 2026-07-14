import { useReveal } from "../hooks/useReveal";

/**
 * Section heading: a display title with a short blue lead-in line.
 *
 * Intentionally NOT a tiny uppercase tracked eyebrow repeated above every
 * section — that pattern is an AI tell. The lead-in is a full descriptive
 * phrase in the signature blue, sitting beside a short rule, and each section
 * passes its own copy so the cadence varies rather than templating.
 */
const SectionHeading = ({ title, lead, align = "left" }) => {
  const [ref, visible] = useReveal();
  const alignment = align === "center" ? "items-center text-center" : "items-start text-left";

  return (
    <div
      ref={ref}
      data-visible={visible}
      className={`flex flex-col ${alignment}`}
    >
      {lead && (
        <span className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-blue">
          <span className="h-px w-8 bg-blue" aria-hidden="true" />
          {lead}
        </span>
      )}
      <h2 className="font-display text-display-lg font-semibold text-ink-strong">{title}</h2>
    </div>
  );
};

export default SectionHeading;
