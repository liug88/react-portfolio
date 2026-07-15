import { useReveal } from "../hooks/useReveal";
import { LEADERSHIP } from "../constants";
import SectionHeading from "./SectionHeading";

const Leadership = () => {
  const [ref, visible] = useReveal();

  return (
    <div className="section-line py-20 md:py-28">
      <SectionHeading lead="Beyond the code" title="Leadership & community" />

      <ul
        ref={ref}
        data-visible={visible}
        className="mt-10 grid gap-x-10 gap-y-0 sm:grid-cols-2"
      >
        {LEADERSHIP.map((l) => (
          <li
            key={`${l.org}-${l.role}`}
            className="flex items-baseline justify-between gap-4 border-b border-line/60 py-4"
          >
            <span className="font-display text-lg text-ink-strong">{l.org}</span>
            <span className="text-right font-pixel text-[11px] text-blue-ink">{l.role}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Leadership;
