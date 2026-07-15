import { useReveal } from "../hooks/useReveal";

/**
 * Section heading: a pixel lead-in label above a rounded display title.
 * Each section passes its own lead copy so the cadence varies rather than
 * templating a uniform eyebrow.
 */
const SectionHeading = ({ title, lead, align = "left" }) => {
  const [ref, visible] = useReveal();
  const alignment = align === "center" ? "items-center text-center" : "items-start text-left";

  return (
    <div ref={ref} data-visible={visible} className={`flex flex-col ${alignment}`}>
      {lead && (
        <span className="mb-3 inline-flex items-center gap-2 font-pixel text-xs uppercase text-blue-ink">
          <span className="inline-block h-2.5 w-2.5 bg-blue" aria-hidden="true" />
          {lead}
        </span>
      )}
      <h2 className="font-display text-display-lg font-bold text-ink-strong">{title}</h2>
    </div>
  );
};

export default SectionHeading;
