import aboutImg from "../assets/about.jpg";
import { ABOUT_TEXT } from "../constants";
import { useReveal } from "../hooks/useReveal";
import SectionHeading from "./SectionHeading";

const About = () => {
  const [ref, visible] = useReveal();
  const paragraphs = ABOUT_TEXT.split("\n\n");

  return (
    <div className="section-line py-20 md:py-28">
      <SectionHeading lead="Who I am" title="A bit about me" />

      <div className="mt-12 grid items-start gap-10 md:grid-cols-[300px_1fr] md:gap-16">
        <div
          ref={ref}
          data-visible={visible}
          className="mx-auto w-full max-w-[300px] md:mx-0 md:sticky md:top-28"
        >
          <div className="overflow-hidden rounded-card border-2 border-line shadow-soft">
            <img
              src={aboutImg}
              alt="Gavin Liu"
              width={300}
              height={360}
              loading="lazy"
              decoding="async"
              className="h-auto w-full object-cover"
            />
          </div>
          <div className="pixel-rule mt-4 w-2/3" aria-hidden="true" />
        </div>

        <div className="max-w-prose space-y-5 text-base leading-relaxed text-muted sm:text-lg">
          {paragraphs.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
