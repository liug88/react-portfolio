import { useReveal } from "../hooks/useReveal";
import { STACK } from "../constants";
import SectionHeading from "./SectionHeading";

const StackGroup = ({ group, items, index }) => {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      data-visible={visible}
      style={{ transitionDelay: `${index * 80}ms` }}
      className="grid gap-4 border-t border-line/60 py-6 md:grid-cols-[200px_1fr] md:items-baseline md:gap-8"
    >
      <h3 className="font-pixel text-sm text-blue-powder">{group}</h3>
      <ul className="flex flex-wrap gap-2.5">
        {items.map((item) => (
          <li
            key={item}
            className="rounded-lg border border-line bg-surface px-3 py-1.5 text-sm text-ink transition-colors duration-300 hover:border-blue/60 hover:text-blue"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
};

const Technologies = () => {
  return (
    <div className="section-line py-20 md:py-28">
      <SectionHeading lead="What I build with" title="Stack" />

      <div className="mt-10">
        {STACK.map((s, i) => (
          <StackGroup key={s.group} group={s.group} items={s.items} index={i} />
        ))}
        <div className="border-t border-line/60" />
      </div>
    </div>
  );
};

export default Technologies;
